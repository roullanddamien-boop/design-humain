// strategie.mjs — la stratégie en design humain, pour l'assistant du site.
// Faits : une stratégie par type (types.mjs) ; l'autorité (autorites.mjs) dit comment on décide, la stratégie comment on agit.
import { TYPES } from './types.mjs';

const sans = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

const QUOI = "La stratégie, en design humain, c'est la règle d'action de ton type : elle dit comment ton corps entre en action sans se heurter aux autres. Elle ne dit pas quoi faire — c'est l'autorité qui décide — elle dit comment y aller. Générateur et Générateur Manifesteur : répondre à ce qui se présente. Manifesteur : informer avant d'agir. Projecteur : attendre une invitation, au sens d'être reconnu pour ce qu'il sait. Réflecteur : attendre un cycle lunaire, environ 28 jours. Ce n'est pas une règle morale ni une recette : c'est le mode d'emploi de ton énergie.";

export function repondreStrategie(tc, c) {
  const q = tc;
  if (!/\bstrategies?\b/.test(q)) return null;
  // Le mot seul ne suffit pas : la stratégie d'entreprise, de vente ou de marque n'est pas celle du type.
  if (/\b(?:marketing|commerciale?s?|vente|marque|entreprise|entreprise|croissance|reseaux?|contenu|prospection|communication|publicitaire|digitale?|business|financiere|militaire|electorale|jeu|echecs)\b/.test(q)) return null;
  let s = QUOI;
  if (c && c.type) {
    const cle = Object.keys(TYPES).find(k => sans(TYPES[k].nom) === sans(c.type));
    if (cle) {
      const t = TYPES[cle];
      s += ' Toi, tu es ' + t.nom + ' : ta stratégie est « ' + t.strategie + ' »';
      if (c.autorite) s += ' Ta stratégie dit comment agir ; ton autorité, ' + String(c.autorite).toLowerCase() + ', dit comment décider.';
      s += ' La question à te poser : ' + t.question;
    } else s += ' Toi, ton type est ' + c.type + '.';
  } else s += ' Calcule ta carte en haut de cette page pour connaître ta stratégie.';
  return s;
}
