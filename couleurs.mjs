// couleurs.mjs — les couleurs, les tons et les bases d'une ligne, pour l'assistant du site.
// Faits du moteur : chaque ligne se divise en six couleurs, chaque couleur en six tons, chaque ton en cinq bases (engine.mjs, gateLine).
// Les six variables se lisent dans la couleur et le ton du Soleil et des nœuds (chart.mjs).

const STRUCT = "Chaque ligne d'une porte se divise en six couleurs (1 à 6), chaque couleur en six tons (1 à 6), chaque ton en cinq bases (1 à 5). La ligne dit le thème ; la couleur et le ton disent avec quelle finesse il se vit.";
const COUL = "Dans une porte, la ligne ne s'arrête pas au sixième : chaque ligne compte six couleurs (1 à 6). La couleur est un réglage plus fin que la ligne — le même thème, vécu sur un mode plus précis. Chaque couleur compte six tons, et chaque ton cinq bases.";
const TON_T = "Chaque couleur compte six tons (1 à 6) : le ton précise la fréquence à laquelle la couleur s'exprime. Chaque ton compte cinq bases (1 à 5).";
const BASE_T = "Chaque ton compte cinq bases (1 à 5) : c'est le dernier étage du calcul, le plus fin. Le moteur les calcule ; tes six variables, elles, se lisent dans la couleur et le ton du Soleil et des nœuds.";

const DEMANDE = /\b(?:c'est quoi|qu'est-ce|c est quoi|qu est ce|signifie|veut dire|explique|definition|defini|definie|sert|fonctionne|marche|role|parle|que fait|que dit|quel est|quelle est|combien|quelle couleur|quel ton)\b/;
const CONTEXTE = /\b(?:design\s+humain|cartes?|portes?|lignes?|variables?|moteur|activation)\b/;

function surCarte(c) {
  const ct = c.colorTone || {};
  const ds = ct.designSun || [], ps = ct.persSun || [], dn = ct.designNode || [], pn = ct.persNode || [];
  if (!ds.length || !ps.length || !dn.length || !pn.length) return '';
  const v = c.vars || {};
  let s = ' Sur ta carte : Soleil de design couleur ' + ds[0] + ', ton ' + ds[1] + ' ; Soleil de personnalité couleur ' + ps[0] + ', ton ' + ps[1] + ' ; nœud de design couleur ' + dn[0] + ', ton ' + dn[1] + ' ; nœud de personnalité couleur ' + pn[0] + ', ton ' + pn[1] + '.';
  if (v.determination) s += ' Tes six variables sortent de là : la détermination (' + v.determination + ') et la cognition (' + v.cognition + ') viennent du Soleil de design ; la motivation (' + v.motivation + ') et le sens (' + v.sens + ') du Soleil de personnalité ; l’environnement (' + v.environnement + ') du nœud de design ; la perspective (' + v.perspective + ') du nœud de personnalité.';
  return s;
}

export function repondreCouleur(tc, c) {
  const q = tc;
  const motC = /\bcouleurs?\b/.test(q);
  const motT = /\btons?\b/.test(q);
  const motB = /\bbases?\b/.test(q);
  if (!motC && !motT && !motB) return null;
  if (/\b(?:prefere|preferee|cheveux|yeux|peau|vetement|decoration|peinture)\b/.test(q)) return null;
  if (!(DEMANDE.test(q) || CONTEXTE.test(q) || (motC && motT) || /\bmes\s+(?:couleurs|tons|bases)\b/.test(q))) return null;
  // Une question de business (« la base de la vente », « la couleur du logo ») n'est pas une question sur la carte.
  if (/\b(?:vente|vendre|client|clients|business|entreprise|marque|logo|site|produit|offre|prix|travail)\b/.test(q) && !/\b(?:design\s+humain|cartes?|portes?|lignes?|variables?)\b/.test(q)) return null;
  let s;
  if (motC && !motT && !motB) s = COUL;
  else if (motT && !motC && !motB) s = TON_T;
  else if (motB && !motC && !motT) s = BASE_T;
  else s = STRUCT;
  if (c) s += surCarte(c);
  else s += ' Calcule ta carte en haut de cette page pour voir tes couleurs et tes tons.';
  return s;
}
