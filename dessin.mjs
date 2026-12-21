// dessin.mjs — le bodygraph, le dessin de la carte, pour l'assistant du site.
// Faits : neuf centres, trente-six canaux, soixante-quatre portes (bodygraph.mjs) ; un centre est défini quand un canal le relie en entier ; deux colonnes, Personnalité et Design (chart.mjs).
import { CNOM } from './composite.mjs';

const QUOI = "Le bodygraph, c'est le dessin de ta carte : neuf centres (les formes), trente-six canaux (les traits qui les relient) et soixante-quatre portes (les chiffres). Un centre est défini quand un canal le relie en entier : il est rempli. Sinon il reste ouvert, en contour, et il prend la couleur des autres. Chaque porte activée s'écrit avec sa ligne, comme 10.3 : la porte 10, ligne 3. La carte se lit en deux colonnes : Personnalité, ce que tu sais de toi, et Design, ce que ton corps porte.";

function surCarte(c) {
  const n = k => CNOM[k] || k;
  const tous = ['head', 'ajna', 'throat', 'g', 'heart', 'spleen', 'sacral', 'sp', 'root'];
  const def = (c.definedCentres || []).map(n);
  const ouv = tous.filter(k => !(c.definedCentres || []).includes(k)).map(n);
  const ch = (c.channels || []).map(p => p[0] + '-' + p[1]);
  let s = ' Sur ta carte : ';
  s += def.length ? def.length + (def.length > 1 ? ' centres définis (' + def.join(', ') + ')' : ' centre défini (' + def[0] + ')') : 'aucun centre défini';
  s += ouv.length ? ' et ' + ouv.length + ' ouvert' + (ouv.length > 1 ? 's (' + ouv.join(', ') + ')' : ' (' + ouv[0] + ')') : '';
  s += ' ; ' + (ch.length ? ch.length + (ch.length > 1 ? ' canaux complets (' + ch.join(', ') + ')' : ' canal complet (' + ch[0] + ')') : 'aucun canal complet');
  s += ' ; ' + ((c.activatedGates || []).length) + ' portes activées.';
  return s;
}

export function repondreDessin(tc, c) {
  const q = tc;
  if (/\b(?:dessin\s+anime|dessin\s+d'?enfant|j'?aime\s+le\s+dessin|faire\s+du\s+dessin|le\s+dessin\s+industriel)\b/.test(q)) return null;
  if (!/\b(?:bodygraph|body\s*graph|corps\s+graphique|dessin(?:\s+(?:de\s+(?:ma\s+|ta\s+|la\s+)?)?carte)?)\b/.test(q)) return null;
  // « Comment lire le bodygraph ? » reste la réponse sur la lecture de la carte.
  if (/\bcomment\s+(?:lire|je\s+lis|on\s+lit|se\s+lit)\b/.test(q)) return null;
  if (/\b(?:danse|graphiste|charte|designer)\b/.test(q)) return null;
  return QUOI + (c ? surCarte(c) : ' Calcule ta carte en haut de cette page pour voir le tien.');
}
