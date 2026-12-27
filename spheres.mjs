// spheres.mjs — les onze sphères des clés génétiques pour l'assistant du site.
// Définitions : cles.mjs (SPHERES) et le manuel business, chapitres 7 à 9.
import { CLES, clesDe } from './cles.mjs';

export const SEQ_INTRO = {
  Activation: "L'Activation est celle de ce que tu es : quatre sphères qui décrivent ta matière première et qui ne changent pas avec les années. Deux viennent de ce que tu connais de toi, deux de ce que les autres voient avant toi. C'est là que se trouve ce que tu vends sans effort, et ce que ça te coûte quand tu t'en éloignes.",
  Vénus: "La Vénus est la séquence de ce qui t'attire et de ce que tu attires : les clients, les formats, les gens avec qui travailler te nourrit au lieu de te vider. Quatre sphères, et une règle simple : quand une vente te coûte, c'est presque toujours l'une de ces quatre qui parle depuis son ombre.",
  Perle: "La Perle est la troisième et la dernière séquence. Elle ne parle pas de ce que tu es, ni de ce qui t'attire : elle parle de ce qui reste quand tu as fini. C'est la séquence du positionnement, celle qui répond à la question que tout le monde se pose sans oser la poser : à quoi tu sers, et pour qui. Elle tient sur trois sphères, dans cet ordre : la Vocation, ce que tu fais concrètement et que les autres viennent chercher ; la Culture, le milieu dans lequel ce travail sonne juste plutôt que faux ; la Perle, ce qui se dépose chez l'autre après ton passage."
};

export const SPHERES_LISTE = { Activation: ["Life's Work", "Évolution", "Rayonnement", "But"], 'Vénus': ["Attraction", "IQ", "EQ", "SQ"], Perle: ["Vocation", "Culture", "Perle"] };

export const SPHERES_DETAIL = {
  "Life's Work": { seq: 'Activation', court: "ce que tu es là pour faire, donc ce que tu vends" },
  "Évolution": { seq: 'Activation', court: "ce que ça te coûte quand tu t'en éloignes" },
  "Rayonnement": { seq: 'Activation', court: "ce que les gens ressentent avant que tu parles" },
  "But": { seq: 'Activation', court: "la raison qui tient dans le temps" },
  "Attraction": { seq: 'Vénus', court: "ce qui t'attire, clients compris" },
  "IQ": { seq: 'Vénus', court: "ta façon de penser le marché" },
  "EQ": { seq: 'Vénus', court: "ta façon de toucher les gens" },
  "SQ": { seq: 'Vénus', court: "ton champ relationnel" },
  "Vocation": { seq: 'Perle', court: "ta contribution concrète", texte: "Ce que tu sais faire et que les autres viennent chercher. Pas ton métier déclaré : la chose précise pour laquelle on te contourne et on vient te voir.", question: "Qu'est-ce qu'on vient chercher chez toi que personne d'autre ne fournit pareil ?" },
  "Culture": { seq: 'Perle', court: "l'environnement où tu travailles juste", texte: "Le milieu, le rythme et les gens avec qui ton travail devient simple. Le même travail, dans un autre cadre, te coûte dix fois plus.", question: "Dans quel cadre travailles-tu sans te forcer, et à quel prix acceptes-tu d'en sortir ?" },
  "Perle": { seq: 'Perle', court: "ce que tu laisses", texte: "Ce qui se dépose chez l'autre quand tu as fini. Ta trace, ce qu'on raconte de toi quand tu n'es pas là.", question: "De quoi parlent les gens quand ils te recommandent à quelqu'un ?" }
};

const NOMS_SPHERE = [
  ['Life\'s Work', /\blife'?s?\s*work\b|\blifes\s*work\b/],
  ['Évolution', /\bevolution\b/],
  ['Rayonnement', /\brayonnement\b/],
  ['But', /\bbut\b/],
  ['Attraction', /\battraction\b/],
  ['IQ', /\biq\b/],
  ['EQ', /\beq\b/],
  ['SQ', /\bsq\b/],
  ['Vocation', /\bvocation\b/],
  ['Culture', /\bculture\b/],
  ['Perle', /\bperle\b/]
];

const DEMANDE = /\b(?:c'est quoi|qu'est-ce|c est quoi|qu est ce|signifie|veut dire|explique|definition|defini|definie|sert|fonctionne|marche|role|parle)\b/;
const CONTEXTE = /\b(?:sphere|spheres|cle|cles|gene|genes|sequence|activation|venus|design\s+humain)\b/;

export function repondreSphere(tc, c) {
  const q = tc;
  // Les trois séquences : « la séquence de la Perle », « ma Vénus », « l'Activation ».
  if (/\bsequence\b|\bsa\s+venus\b|\bma\s+venus\b|\bta\s+venus\b|\bl'?activation\b|\bmon\s+activation\b|\bta\s+activation\b/.test(q)) {
    const seq = /\bperle\b/.test(q) ? 'Perle' : /\bvenus\b/.test(q) ? 'Vénus' : /\bactivation\b/.test(q) ? 'Activation' : null;
    if (seq && (DEMANDE.test(q) || CONTEXTE.test(q) || q.trim().length <= 30)) {
      let s = SEQ_INTRO[seq] + ' ' + (seq === 'Activation' ? "Ses quatre sphères : Life's Work, Évolution, Rayonnement, But." : seq === 'Vénus' ? "Ses quatre sphères : Attraction, IQ, EQ, SQ." : 'Ses trois sphères : Vocation, Culture, Perle.');
      if (c) {
        const v = clesDe(c).filter(k => k.sequence === seq);
        if (v.length) s += ' Sur ta carte : ' + v.map(k => k.sphere + ' ' + k.gate + '.' + k.line + ' — ' + k.ombre + ' → ' + k.don).join(' ; ') + '.';
      } else s += ' Calcule ta carte en haut de cette page pour voir les tiennes.';
      return s;
    }
  }
  // Les onze sphères, en une phrase.
  if (/\b(?:onze|11)\s+spheres\b|\bquelles?\s+(?:sont\s+)?(?:mes|les|tes)\s+spheres\b|\bles\s+spheres\s+des\s+cles\b/.test(q)) {
    let s = "Les onze sphères des clés génétiques se lisent en trois séquences. Activation : Life's Work, Évolution, Rayonnement, But. Vénus : Attraction, IQ, EQ, SQ. Perle : Vocation, Culture, Perle.";
    if (c) s += ' Sur ta carte : ' + clesDe(c).map(k => k.sphere + ' ' + k.gate + '.' + k.line).join(' ; ') + '.';
    else s += ' Calcule ta carte en haut de cette page pour voir les tiennes.';
    return s;
  }
  // La notion générale : « c'est quoi une sphère ? », « une sphère en design humain ».
  const QUOI_SPHERE = "Une sphère est une des onze positions des clés génétiques : chacune associe une porte et une ligne de ta carte à un thème de vie, avec son ombre, son don et son siddhi. Elles se lisent en trois séquences : l'Activation (ce que tu es : Life's Work, Évolution, Rayonnement, But), la Vénus (ce qui t'attire : Attraction, IQ, EQ, SQ) et la Perle (ce que tu laisses : Vocation, Culture, Perle). Donne-moi le nom d'une sphère (« la Life's Work », « ma Vocation ») et je te donne la tienne.";
  if (/\bspheres?\b/.test(q) && (DEMANDE.test(q) || /\bdesign\s+humain\b|\bcles?\s+genetiques?\b/.test(q) || q.trim().split(/\s+/).length <= 5)) {
    return QUOI_SPHERE;
  }
  // Une sphère précise.
  for (const [nom, rx] of NOMS_SPHERE) {
    if (!rx.test(q)) continue;
    const D = SPHERES_DETAIL[nom];
    // « but », « culture », « attraction »… sont des mots courants : pour eux il faut une vraie question ou le vocabulaire des clés.
    const AMBIGUS = ['But', 'Culture', 'Attraction', 'Évolution', 'Rayonnement'];
    const surLaSphere = DEMANDE.test(q) || CONTEXTE.test(q) || (q.trim().length <= 25 && AMBIGUS.indexOf(nom) < 0);
    if (!surLaSphere) return null;
    let s = nom + ' — sphère ' + (D.seq === 'Activation' ? "de l'Activation" : D.seq === 'Vénus' ? 'de Vénus' : 'de la Perle') + ' : ' + D.court + '.';
    if (D.texte) s += ' ' + D.texte;
    if (c) {
      const k = clesDe(c).find(x => x.sphere === nom);
      if (k) s += ' Sur ta carte : porte ' + k.gate + '.' + k.line + ' — ' + k.ombre + ' → ' + k.don + ' → ' + k.siddhi + '.';
    } else s += ' Calcule ta carte en haut de cette page pour voir la tienne.';
    if (D.question) s += ' La question à te poser : ' + D.question;
    return s;
  }
  return null;
}
