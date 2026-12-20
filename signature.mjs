// signature.mjs — la signature et le thème (non-soi) d'un type, pour l'assistant du site.
// Mêmes mots que types.mjs : la réponse et la page ne peuvent pas se contredire.
import { TYPES } from './types.mjs';

const CLE = { 'Générateur': 'generateur', 'Générateur Manifesteur': 'generateur-manifesteur', 'Manifesteur': 'manifesteur', 'Projecteur': 'projecteur', 'Réflecteur': 'reflecteur' };
const SIGNATURES = [
  ['le Générateur', 'la satisfaction', 'la frustration'],
  ['le Générateur Manifesteur', 'la satisfaction', 'la frustration, et parfois la colère'],
  ['le Manifesteur', 'la paix', 'la colère'],
  ['le Projecteur', 'le succès', 'l’amertume'],
  ['le Réflecteur', 'la surprise', 'la déception']
];
const liste = () => SIGNATURES.map(s => s[0] + ' : ' + s[1] + ' / ' + s[2]).join(' ; ') + '.';

function infos(c) { const k = c && CLE[c.type]; return k ? TYPES[k] || null : null; }

export function repondreSignature(tc, c) {
  const motSig = /\bsignature\b|\b(?:signe|signal)\s+que\s+(?:tu|je)\s+(?:es|suis)\s+(?:aligne|sur\s+la\s+bonne\s+voie)/.test(tc);
  const motTheme = /\btheme\b/.test(tc); // « non-soi » reste la réponse nonsoi existante
  const ressenti = /\b(?:frustr\w*|amer|amertume|aigri\w*|colere|colereux|colereuse|decu\w*|deception)\b/.test(tc);
  if (!motSig && !motTheme && !ressenti) return null;
  const x = infos(c);

  if (ressenti && !motSig && !motTheme) {
    if (!x) return null;
    const m = tc.match(/\b(frustr\w*|amer|amertume|aigri\w*|colere|colereux|colereuse|decu\w*|deception)\b/);
    const mot = m ? m[1] : '';
    const nom = /^frustr/.test(mot) ? 'La frustration' : /^(?:amer|amertume|aigri)/.test(mot) ? 'L’amertume' : /^colere/.test(mot) ? 'La colère' : 'La déception';
    const base = nom.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const norm = t2 => t2.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const sansArt = base.replace(/^(?:la |le |l’|l')/, '');
    const adj = /^frustr/.test(mot) ? 'frustré' : /^(?:amer|amertume|aigri)/.test(mot) ? 'amer' : /^colere/.test(mot) ? 'en colère' : 'déçu';
    if (norm(x.nonSoi).indexOf(base) < 0) {
      const qui = SIGNATURES.find(s2 => norm(s2[2]).indexOf(sansArt) >= 0);
      if (!qui) return null;
      return nom + ' est le signal de non-soi ' + qui[0].replace(/^le /, 'du ') + '. Chez toi, ' + x.nom + ', le signal est ' + x.nonSoi + ', et ta signature est ' + x.signature + '. La question utile n\'est pas pourquoi je suis ' + adj + ', mais qu\'est-ce que je viens d\'accepter sans que ça me réponde.';
    }
    return nom + ' est le signal de non-soi de ton type, ' + x.nom + ' : le non-soi est le signal qui te prévient que tu t\'es écarté de toi. Ta signature, à l\'inverse, est ' + x.signature + '. Il n\'est pas à supprimer, il est à écouter tôt : trente secondes de ' + sansArt + ' au bon moment évitent trois mois d\'épuisement. La question utile n\'est pas pourquoi je suis ' + (/^frustr/.test(mot) ? 'frustré' : /^(?:amer|amertume|aigri)/.test(mot) ? 'amer' : /^colere/.test(mot) ? 'en colère' : 'déçu') + ', mais qu\'est-ce que je viens d\'accepter sans que ça me réponde.';
  }

  if (motSig && motTheme) {
    return 'Chaque type a sa signature et son thème : ' + liste() + (x ? ' Sur ta carte : ' + x.nom + ', signature ' + x.signature + ', thème ' + x.nonSoi + '.' : ' Calcule ta carte en haut de la page pour voir la tienne.');
  }
  if (motSig) {
    return 'La signature est le signal que tu vis juste : elle arrive quand tu suis ta stratégie.' + (x ? ' Pour ton type, ' + x.nom + ', c\'est ' + x.signature + '. Le thème, lui, est le signal inverse, le non-soi : ' + x.nonSoi + '.' : ' Par type : ' + liste()) + ' Quand tu suis ta stratégie, c\'est elle qui arrive ; quand tu l\'oublies, c\'est le thème qui parle.';
  }
  return 'Le thème, c\'est le non-soi : le signal qui te prévient que tu t\'es écarté de toi.' + (x ? ' Pour ton type, ' + x.nom + ', c\'est ' + x.nonSoi + '. Ta signature, à l\'inverse, est ' + x.signature + '.' : ' Par type : ' + liste()) + ' Il n\'est pas à supprimer, il est à écouter tôt : trente secondes au bon moment évitent trois mois d\'épuisement. La question utile n\'est pas pourquoi je suis frustré, mais qu\'est-ce que je viens d\'accepter sans que ça me réponde.';
}
