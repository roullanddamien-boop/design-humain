// composite.mjs — cartes composites (deux personnes) et cartes de groupe (Penta, 3 à 5 personnes)
// Croise les activations de plusieurs cartes, repère les canaux qui se complètent et ceux qui se répètent.
import { CENTRES, CHANNELS, svgBodygraph } from './bodygraph.mjs';

const ORDER_C = ['head','ajna','throat','g','heart','spleen','sacral','sp','root'];
export const CNOM = { head:"Tête", ajna:"Ajna", throat:"Gorge", g:"G", heart:"Cœur", spleen:"Rate", sacral:"Sacré", sp:"Plexus solaire", root:"Racine" };
const GATE_CENTRE = {};
for (const [k,c] of Object.entries(CENTRES)) for (const g of c.gates) GATE_CENTRE[g]=k;

const gatesOf = c => new Set(c.activatedGates);
const fullOf  = c => new Set(CHANNELS.filter(([a,b]) => gatesOf(c).has(a) && gatesOf(c).has(b)).map(([a,b]) => a+"-"+b));

function centresDe(channels){
  const adj = {};
  for (const [a,b] of channels){ const ca=GATE_CENTRE[a], cb=GATE_CENTRE[b]; (adj[ca]=adj[ca]||[]).push(cb); (adj[cb]=adj[cb]||[]).push(ca); }
  const defined = Object.keys(adj).sort((x,y)=>ORDER_C.indexOf(x)-ORDER_C.indexOf(y));
  const seen = new Set(); let groups = 0;
  for (const c of defined){ if (seen.has(c)) continue; groups++; const q=[c]; seen.add(c);
    while(q.length){ const x=q.pop(); for(const y of (adj[x]||[])) if(!seen.has(y)){ seen.add(y); q.push(y); } } }
  return { defined, groups };
}

const defLabel = g => g<=1?"simple":g===2?"double":g===3?"triple":g===4?"quadruple":"multiple";

// Qui porte quoi : 1 = porte basse seule, 2 = porte haute seule, 3 = les deux.
function halves(charts, g1, g2){
  return charts.map(c => (gatesOf(c).has(g1)?1:0) + (gatesOf(c).has(g2)?2:0));
}

// Deux cartes : compagnonnage, électromagnétique, dominance, compromis.
export function relation(a, b){
  const A=gatesOf(a), B=gatesOf(b);
  const out = { compagnonnage:[], electromagnetique:[], dominance:[], compromis:[] };
  for (const [g1,g2] of CHANNELS){
    const a1=A.has(g1), a2=A.has(g2), b1=B.has(g1), b2=B.has(g2);
    const fa=a1&&a2, fb=b1&&b2;
    if (fa&&fb) out.compagnonnage.push([g1,g2]);
    else if ((fa&&(b1||b2)) || (fb&&(a1||a2))) out.compromis.push([g1,g2]);
    else if ((a1&&b2)||(a2&&b1)) out.electromagnetique.push([g1,g2]);
    else if ((a1&&b1&&!a2&&!b2)||(a2&&b2&&!a1&&!b1)) out.dominance.push([g1,g2]);
  }
  return out;
}

// Carte composite : les deux jeux d'activations fusionnés.
export function composite(a, b){
  const gates = [...new Set([...a.activatedGates, ...b.activatedGates])].sort((x,y)=>x-y);
  const set = new Set(gates);
  const channels = CHANNELS.filter(([x,y]) => set.has(x) && set.has(y));
  const { defined, groups } = centresDe(channels);
  const rel = relation(a,b);
  const canaux = channels.map(([g1,g2]) => {
    const h = halves([a,b], g1, g2);
    const seulA = h[0]===3, seulB = h[1]===3;
    const cle = seulA&&seulB ? "les deux l'ont en entier" : seulA ? "A seule" : seulB ? "B seule" :
      ((h[0]===1&&h[1]===2)||(h[0]===2&&h[1]===1)) ? "une moitié chacun" :
      (h[0]&&h[1]) ? "les deux y touchent" : "incomplet";
    return { canal: g1+"-"+g2, cle, a: h[0], b: h[1] };
  });
  return { gates, channels, definedCentres: defined, definition: defLabel(groups), relation: rel, canaux };
}

// Carte de groupe (Penta) : trois à cinq cartes réunies.
export function penta(charts){
  const all = [...new Set(charts.flatMap(c=>c.activatedGates))].sort((x,y)=>x-y);
  const set = new Set(all);
  const channels = CHANNELS.filter(([x,y]) => set.has(x) && set.has(y));
  const { defined, groups } = centresDe(channels);
  const details = channels.map(([g1,g2]) => {
    const h = halves(charts, g1, g2);
    const owners = h.map((v,i)=>v===3?i:-1).filter(i=>i>=0);
    const lows = h.map((v,i)=>v===1?i:-1).filter(i=>i>=0);
    const highs = h.map((v,i)=>v===2?i:-1).filter(i=>i>=0);
    let mode, porteurs;
    if (owners.length) { mode = "porté en entier"; porteurs = owners; }
    else if (lows.length && highs.length) { mode = "électromagnétique"; porteurs = [lows[0], highs[0]].sort((x,y)=>x-y); }
    else { mode = "à moitié"; porteurs = [...new Set([...lows, ...highs])]; }
    return { canal: g1+"-"+g2, porteurs, mode, complet: owners.length>0 };
});
  const apport = charts.map((c,i) => {
    const portes = [...gatesOf(c)].filter(g => charts.filter(o=>gatesOf(o).has(g)).length===1);
    return { index: i, portesUniques: portes };
  });
  return { membres: charts.length, gates: all, channels, definedCentres: defined, definition: defLabel(groups), details, apport };
}

const nom = c => c.label || "carte";
const liste = arr => arr.length ? arr.map(c=>c.join("-")).join(", ") : "aucun";

// Texte simple, sans jargon, pour la personne qui lit.
export function texteComposite(a, b){
  const c = composite(a, b);
  const r = c.relation;
  const L = [];
  L.push("Votre carte à deux, " + nom(a) + " et " + nom(b) + ".");
  L.push("Ensemble, vous définissez " + c.definedCentres.length + " centres sur neuf : " + (c.definedCentres.map(k=>CNOM[k]).join(", ") || "aucun") + ". Définition " + c.definition + ".");
  L.push("");
  if (r.electromagnetique.length) L.push("Ce qui se complète entre vous (" + r.electromagnetique.length + ") : " + liste(r.electromagnetique) + ". Un seul de vous a une porte, l'autre a la seconde : ce canal ne vit que quand vous êtes ensemble. C'est l'attirance, et c'est aussi ce qui s'éteint quand vous vous séparez.");
  else L.push("Rien ne se complète entre vous : aucun canal ne se forme par la rencontre. Vous ne vous réveillez pas l'un l'autre sur ce plan, il faut le chercher ailleurs.");
  if (r.compagnonnage.length) L.push("Ce que vous partagez déjà (" + r.compagnonnage.length + ") : " + liste(r.compagnonnage) + ". Vous fonctionnez pareil sur ces sujets, sans effort, mais personne ne réveille l'autre.");
  else L.push("Vous ne partagez aucun canal entier : sur chaque canal, l'un apporte quelque chose que l'autre n'a pas.");
  if (r.dominance.length) L.push("Ce qui est répété (" + r.dominance.length + ") : " + liste(r.dominance) + ". Vous portez la même porte seule : même point fixe, même angle mort, et parfois la même discussion qui tourne.");
  else L.push("Aucune porte portée en double : vos points fixes ne se superposent pas.");
  if (r.compromis.length) L.push("Ce qu'un seul définit (" + r.compromis.length + ") : " + liste(r.compromis) + ". L'un tient le canal entier, l'autre y touche : le premier entraîne, le second s'ajuste ou subit.");
  else L.push("Aucun canal n'est tenu en entier par un seul de vous deux.");
  return L.join(String.fromCharCode(10));
}

export function textePenta(charts, noms){
  const p = penta(charts);
  const L = [];
  L.push("La carte du groupe : " + p.membres + " personnes, " + p.definedCentres.length + " centres définis ensemble (" + (p.definedCentres.map(k=>CNOM[k]).join(", ") || "aucun") + ").");
  const el = p.details.filter(d=>d.mode==="électromagnétique");
  const ent = p.details.filter(d=>d.mode==="porté en entier");
  const part = p.details.filter(d=>d.mode==="à moitié");
  L.push("");
  if (el.length) L.push("Canaux qui n'existent que par la rencontre (" + el.length + ") : " + el.map(d=>d.canal + " (" + d.porteurs.map(i=>noms[i]).join(" + ") + ")").join(" ; ") + ". Aucune de ces personnes ne l'a seule : le groupe crée ce canal, et il disparaît quand le groupe se sépare.");
  else L.push("Aucun canal ne naît de la rencontre : tout ce que le groupe définit est déjà porté en entier par quelqu'un.");
  if (ent.length) L.push("Canaux portés en entier par une seule personne (" + ent.length + ") : " + ent.map(d=>d.canal + " (" + noms[d.porteurs[0]] + ")").join(" ; ") + ". Le groupe les tient pour acquis, et la personne qui les porte est celle à qui l'on demande, sans le dire, de les assumer.");
  if (part.length) L.push("Canaux restés à moitié malgré le groupe (" + part.length + ") : " + part.map(d=>d.canal).join(", ") + ". Le groupe y touche sans le définir : c'est une zone que personne ne tient, et où les rôles se cherchent.");
  L.push("");
  L.push("Ce que chacun apporte en propre, que personne d'autre ne porte : " + p.apport.map(a=>noms[a.index] + " " + a.portesUniques.length + " portes").join(", ") + ".");
  return L.join(String.fromCharCode(10));
}

// Rendu visuel : le graphique des deux cartes réunies, dans la charte standard.
export function carteCompositeSvg(a, b, largeur = 520){
  const c = composite(a, b);
  const corps = svgBodygraph({
    definedCentres: c.definedCentres,
    activatedGates: c.gates,
    channels: c.channels,
  });
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 980" width="' + largeur + '" height="' + Math.round(largeur*980/760) + '">' +
    '<rect width="760" height="980" fill="#fbf8f1"/>' + corps + '</svg>';
}

// Rendu visuel d'un groupe (Penta) : la réunion des cartes, dans la charte standard.
export function carteGroupeSvg(charts, largeur = 520){
  const g = penta(charts);
  const corps = svgBodygraph({
    definedCentres: g.definedCentres,
    activatedGates: g.gates,
    channels: g.channels,
  });
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 980" width="' + largeur + '" height="' + Math.round(largeur*980/760) + '">' +
    '<rect width="760" height="980" fill="#fbf8f1"/>' + corps + '</svg>';
}
