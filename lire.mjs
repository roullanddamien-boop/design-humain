// lire.mjs — comment lire sa carte, par où commencer. Pour l'assistant du site.
import { CNOM } from './composite.mjs';

const ORDRE = ['determination', 'cognition', 'environnement', 'perspective', 'motivation', 'sens'];
const MOTS = ['determination', 'cognition', 'environnement', 'perspective', 'motivation', 'sens'];

export function repondreLire(tc, c) {
  const lire = /\b(?:comment\s+(?:lire|je\s+lis|on\s+lit|se\s+lit|dechiffre|decrypter|comprendre|utiliser)|lire\s+(?:ma|sa|une|la|ta)\s+carte|(?:que|quoi)\s+(?:faire|regarder)\s+(?:de|dans|en\s+premier\s+avec)\s+(?:ma|la)\s+carte|par\s+ou\s+(?:commencer|je\s+commence|on\s+commence|debuter|demarrer)|je\s+commence\s+par\s+quoi|par\s+quoi\s+commencer|(?:quoi|que)\s+regarder\s+d'abord|premier\s+pas\s+(?:dans|sur)\s+(?:ma|la)\s+carte)\b/.test(tc);
  if (!lire) return null;
  // Une question sur un élément précis (« le canal 5-15 », « la porte 25 », « l'ombre ») n'est pas une demande de mode d'emploi.
  if (/\b(?:porte|canal|canaux|ligne|lignes|sphere|sequence|ombre|siddhi|don)\b/.test(tc) && !/\b(?:carte|commencer|d'abord|premier)\b/.test(tc)) return null;
  if (!c) return "Une carte se lit en six temps : 1) le type et sa stratégie ; 2) l'autorité, qui tranche ; 3) le profil, deux lignes ; 4) les centres définis et ouverts ; 5) les canaux et la croix ; 6) les variables. Calcule ta carte en haut de la page, puis demande-moi chaque point : « c'est quoi mon autorité ? », « le canal 5-15 », « la porte 25 ».";
  const dc = (c.definedCentres || []).map(k => CNOM[k] || k);
  const tous = Object.keys(CNOM || {}).filter(k => !(c.definedCentres || []).includes(k)).map(k => CNOM[k] || k);
  const ch = (c.channels || []).map(p => p[0] + '-' + p[1]);
  const vars = c.vars || {};
  let s = 'Ta carte se lit en six temps. ';
  s += '1. Le type : ' + (c.type || 'ton type') + ', et sa stratégie : ' + String(c.strategie || '').toLowerCase().replace(/^./, m => m) + '. ';
  s += '2. L\'autorité : ' + (c.autorite || '') + ', c\'est elle qui tranche, pas la tête. ';
  s += '3. Le profil : ' + (c.profil || '') + ', deux lignes, l\'une consciente et l\'autre inconsciente. ';
  s += '4. Les centres : ' + dc.length + ' définis (' + dc.join(', ') + ')' + (tous.length ? ' et ' + tous.length + ' ouverts (' + tous.join(', ') + '), où tu prends l\'état de la pièce.' : '.') + ' ';
  s += '5. Les canaux : ' + (ch.length ? ch.length + ' complets (' + ch.join(', ') + ')' : 'aucun complet') + (c.cross ? ', et ta croix : ' + String(c.cross).split(' · ')[0] : '') + '. ';
  const v1 = vars.determination ? 'détermination ' + vars.determination : '';
  const v2 = vars.cognition ? 'cognition ' + vars.cognition : '';
  s += '6. Les variables, les réglages du corps' + ((v1 || v2) ? ' : ' + [v1, v2].filter(Boolean).join(', ') : '') + '. ';
  s += 'Demande-moi un point précis : « c\'est quoi mon autorité ? », « le canal 5-15 », « la porte 25 ».';
  return s;
}
