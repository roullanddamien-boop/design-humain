// Transit : ce que le ciel active maintenant, et ce que cela fait à une carte donnée.
import { jd, positions, gateLine } from './engine.mjs';
import { CENTRES, CHANNELS } from './bodygraph.mjs';

export const TPLANETS=['Sun','Earth','Node','SouthNode','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];
export const TPNOM={Sun:'Soleil',Earth:'Terre',Node:'Nœud Nord',SouthNode:'Nœud Sud',Moon:'Lune',Mercury:'Mercure',Venus:'Vénus',Mars:'Mars',Jupiter:'Jupiter',Saturn:'Saturne',Uranus:'Uranus',Neptune:'Neptune',Pluto:'Pluton'};
export const GATE_NAMES={"1":"Le Créatif","2":"Réceptivité","3":"La Mise en ordre","4":"La formulation","5":"Rythmes fixes","6":"Conflit","7":"Rôle du soi","8":"Contribution","9":"La Concentration","10":"Comportement du soi","11":"Les idées","12":"Prudence","13":"L'Écouteur","14":"Possession en grand","15":"Extrêmes","16":"Enthousiasme","17":"Opinions","18":"Correction","19":"L'Approche","20":"Le Présent","21":"Le Chasseur","22":"L'Ouverture","23":"Assimilation","24":"Le Retour","25":"Innocence","26":"L'Égoïste","27":"La Nutrition","28":"Le Joueur","29":"La Persévérance","30":"Désir","31":"Influence","32":"Continuité","33":"Retrait","34":"Le Pouvoir","35":"Changement","36":"La Crise","37":"La Famille","38":"Le Combattant","39":"La Provocation","40":"Délivrance","41":"Contraction","42":"Croissance","43":"La Percée","44":"La Vigilance","45":"Le Rassembleur","46":"L'Amour du corps","47":"Réalisation","48":"La Profondeur","49":"Principes","50":"Les Valeurs","51":"Le Choc","52":"Immobilité","53":"Développement","54":"L'Ambition","55":"L'Esprit","56":"La Stimulation","57":"L'Intuition","58":"La Joie","59":"Sexualité","60":"Limitation","61":"La Mystérieuse","62":"Détail","63":"Le Doute","64":"La Confusion"};
const ORDER_C=['head','ajna','throat','g','heart','spleen','sacral','sp','root'];
const GATE_CENTRE={}; for(const [k,c] of Object.entries(CENTRES)) for(const g of c.gates) GATE_CENTRE[g]=k;

export function jdOf(d){ return jd(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate(),d.getUTCHours()+d.getUTCMinutes()/60+d.getUTCSeconds()/3600); }

function centresDe(channels){
  const adj={};
  for(const [a,b] of channels){ const ca=GATE_CENTRE[a], cb=GATE_CENTRE[b]; if(!ca||!cb) continue; (adj[ca]=adj[ca]||[]).push(cb); (adj[cb]=adj[cb]||[]).push(ca); }
  const defined=Object.keys(adj).sort((a,b)=>ORDER_C.indexOf(a)-ORDER_C.indexOf(b));
  let groups=0; const seen=new Set();
  for(const c of defined){ if(seen.has(c)) continue; groups++; const q=[c]; seen.add(c);
    while(q.length){ const x=q.pop(); for(const y of (adj[x]||[])) if(!seen.has(y)){ seen.add(y); q.push(y); } } }
  return {defined, groups};
}

// Le ciel à un instant donné : une seule série d'activations, pas de côté inconscient.
export function ciel(date){
  const j=jdOf(date), p=positions(j), gates={};
  for(const k of TPLANETS) gates[k]=gateLine(p[k]);
  const activatedGates=[...new Set(TPLANETS.map(k=>gates[k].gate))];
  const set=new Set(activatedGates);
  const channels=CHANNELS.filter(([a,b])=>set.has(a)&&set.has(b));
  const {defined,groups}=centresDe(channels);
  return {jd:j, instant:date, gates, activatedGates, channels, centres:defined, definition:groups};
}

// Ce que ce ciel fait à une carte déjà calculée.
export function surLaCarte(natal, t){
  const natalGates=new Set(natal.activatedGates);
  const lignes={};
  for(const side of ['personality','design']) for(const k of TPLANETS){ const a=natal[side]&&natal[side][k]; if(a){ (lignes[a.gate]=lignes[a.gate]||new Set()).add(a.line); } }
  const touches=TPLANETS.map(k=>({planete:k, nomPlanete:TPNOM[k], gate:t.gates[k].gate, ligne:t.gates[k].line, nom:GATE_NAMES[t.gates[k].gate]||'', chezToi:natalGates.has(t.gates[k].gate), memeLigne:lignes[t.gates[k].gate]?lignes[t.gates[k].gate].has(t.gates[k].line):false}));
  const tenus=[];
  for(const [a,b] of natal.channels){ const cote=[]; if(t.activatedGates.includes(a)) cote.push(a); if(t.activatedGates.includes(b)) cote.push(b); if(cote.length) tenus.push({canal:a+'-'+b, portes:cote}); }
  const union=new Set([...natalGates,...t.activatedGates]);
  const canauxUnion=CHANNELS.filter(([a,b])=>union.has(a)&&union.has(b));
  const natalCh=new Set(natal.channels.map(([a,b])=>a+'-'+b));
  const nouveaux=canauxUnion.filter(([a,b])=>!natalCh.has(a+'-'+b)&&!natalCh.has(b+'-'+a));
  const cenNatal=new Set(natal.definedCentres);
  const cenUnion=centresDe(canauxUnion).defined;
  const gagnes=cenUnion.filter(c=>!cenNatal.has(c));
  return {touches, tenus, nouveaux, gagnes, canauxUnion, portesTouchees:touches.filter(x=>x.chezToi).map(x=>x.gate)};
}

// Un graphique minimal pour le ciel du moment, dessiné par svgBodygraph.
export function grapheCiel(t){ return {definedCentres:t.centres, activatedGates:t.activatedGates, channels:t.channels}; }
