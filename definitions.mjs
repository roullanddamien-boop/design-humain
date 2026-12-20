// definitions.mjs — la définition (simple, double, triple, quadruple) pour l'assistant du site.
// Lue sur la carte comme dans chart.mjs : c.definition, c.groups, et les blocs de centres reliés par les canaux.
import { GATE_CENTRE } from './bodygraph.mjs';
import { CNOM } from './composite.mjs';

export const DEFINITIONS = {
  simple: {
    nom: 'La définition simple',
    texte: "Tous tes centres définis sont reliés et forment un seul bloc : l'information circule de l'un à l'autre sans passer par l'extérieur. Une seule mécanique, cohérente, qui décide et avance d'un seul tenant. L'angle mort, c'est qu'elle se voit mal de l'intérieur : demande à ton entourage de te la décrire, tu seras surpris."
  },
  double: {
    nom: 'La définition double',
    texte: "Tes centres définis forment deux blocs séparés : l'information passe de l'un à l'autre par les centres ouverts, au contact des autres, avec un temps de traduction. Deux mécaniques cohabitent, chacune à son rythme ; d'où l'impression, parfois, d'être deux personnes à la fois. Ce n'est pas un défaut : c'est une traduction à laisser faire."
  },
  triple: {
    nom: 'La définition triple',
    texte: "Tes centres définis forment trois blocs séparés : aucun ne communique directement avec les autres, tout passe par les centres ouverts, donc par le contact. Trois mécaniques cohabitent, avec des vitesses différentes ; tu as besoin de les laisser se rejoindre avant de conclure."
  },
  quadruple: {
    nom: 'La définition quadruple',
    texte: "Tes centres définis forment quatre blocs séparés : tout passe par les centres ouverts et par les autres. Quatre mécaniques cohabitent, très indépendantes les unes des autres ; tu as besoin de temps et de monde pour qu'elles s'accordent."
  }
};

const INTRO = "La définition, c'est le nombre de blocs séparés que forment tes centres définis : deux centres reliés par un canal forment un même bloc. Elle ne change ni ton type ni ton autorité : elle dit combien de mécaniques cohabitent en toi.";

const DEPUIS = { 'Définition simple': 'simple', 'Définition double': 'double', 'Définition triple': 'triple', 'Définition quadruple': 'quadruple' };
const MOTS = { 1: 'un seul bloc', 2: 'deux blocs', 3: 'trois blocs', 4: 'quatre blocs' };

// Les blocs de centres reliés par les canaux, dans l'ordre de la carte : [[Gorge, G, Sacré, Rate]] pour Damien.
export function blocsDe(c) {
  const adj = {};
  for (const [a, b] of (c.channels || [])) { const ca = GATE_CENTRE[a], cb = GATE_CENTRE[b]; if (!ca || !cb) continue; (adj[ca] = adj[ca] || []).push(cb); (adj[cb] = adj[cb] || []).push(ca); }
  const vus = new Set(); const out = [];
  for (const k of (c.definedCentres || [])) {
    if (vus.has(k)) continue;
    const pile = [k]; vus.add(k); const bloc = [];
    while (pile.length) { const x = pile.pop(); bloc.push(CNOM[x] || x); for (const y of (adj[x] || [])) if (!vus.has(y)) { vus.add(y); pile.push(y); } }
    out.push(bloc);
  }
  return out;
}

function toi(c) {
  if (c.definition === 'Aucune définition') return "Toi, tu es réflecteur : aucun centre défini, aucune définition — tous tes centres sont ouverts, et ta carte reflète l'état de la pièce.";
  const k = DEPUIS[c.definition];
  if (!k) return '';
  const b = blocsDe(c);
  let s = 'Toi, tu es en définition ' + k;
  if (b.length) s += ' : ' + (MOTS[b.length] || b.length + ' blocs') + ' — ' + b.map(x => x.join(', ')).join(' ; ');
  return s + '.';
}

export function repondreDefinition(tc, c) {
  const q = tc;
  const m = q.match(/\b(?:definition|definitions)\s+(simple|double|triple|quadruple)\b|\b(simple|double|triple|quadruple)\s+definitions?\b|\b(?:defini|definie|definis|definies)\s+(simple|double|triple|quadruple)\b/);
  if (!m && !/\bdefinitions?\b/.test(q)) return null;
  // « la définition de mon type », « la définition du projecteur » : une autre question, qui a sa propre réponse.
  const AUTRE = /\b(?:type|types|projecteur|projecteurs|generateur|generateurs|manifesteur|manifesteurs|reflecteur|reflecteurs|centre|centres|canal|canaux|porte|portes|ligne|lignes|croix|profil|profils|variable|variables|autorite|autorites|cle|cles|sphere|spheres|mot|expression)\b/;
  if (!m && AUTRE.test(q)) return null;
  const demande = m ? (m[1] || m[2] || m[3]) : null;
  const k = c ? DEPUIS[c.definition] : null;
  if (demande) {
    let s = DEFINITIONS[demande].texte;
    if (c) { s += (k === demande) ? " C'est la tienne." : (k ? ' ' + toi(c) : ''); }
    else s += " Calcule ta carte en haut de cette page pour savoir laquelle est la tienne.";
    return s;
  }
  let s = INTRO;
  if (c) { const t = toi(c); if (t) s += ' ' + t + (k ? ' ' + DEFINITIONS[k].texte : ''); }
  else s += " Calcule ta carte en haut de cette page : ta définition est écrite sur la carte.";
  return s;
}
