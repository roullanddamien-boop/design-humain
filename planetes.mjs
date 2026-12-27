// planetes.mjs — le rôle de chaque planète dans une porte, pour l'assistant du site.
// Textes repris de planetes.mjs du moteur, les mêmes que le guide long (« Tes activations : d'abord la planète, puis la porte »).
import { GATE_NAMES } from './transit.mjs';

export const PLANETES = {
  Sun: {
    nom: 'Soleil', regit: "l'élan de vie, ce que tu es là pour montrer",
    effet: "Dans une porte, le Soleil la met au premier plan. C'est la partie de toi que les autres voient d'abord et que tu ne peux pas vraiment cacher.",
    conscient: "En conscient, il décrit ce que tu sais de toi et ce que tu montres : ta vitrine.",
    inconscient: "En inconscient, il décrit ce que les autres perçoivent de toi avant que tu le saches toi-même : ton rayonnement, l'effet que tu fais en entrant dans une pièce."
  },
  Earth: {
    nom: 'Terre', regit: "l'ancrage, le corps, ce qui te tient debout",
    effet: "La Terre équilibre toujours le Soleil. Dans une porte, elle dit où tu redescends, ce qui te rattrape quand tu t'emballes, et ce qui rend ta présence utilisable pour les autres.",
    conscient: "En conscient, elle montre l'appui que tu connais : le terrain sur lequel tu t'appuies volontairement.",
    inconscient: "En inconscient, elle montre l'appui que les autres sentent chez toi, souvent plus solide que ce que tu crois."
  },
  Node: {
    nom: 'nœud Nord', regit: "la direction que tu prends avec le temps",
    effet: "Dans une porte, le nœud Nord indique une compétence qui se construit avec l'âge et par les rencontres. Elle n'est pas donnée au départ, elle s'acquiert, et elle devient un repère pour les autres.",
    conscient: "En conscient, il pointe l'apprentissage que tu as identifié : tu sais que tu y travailles.",
    inconscient: "En inconscient, il pointe un apprentissage que la vie t'impose sans que tu l'aies choisi, et que tu reconnais en regardant derrière toi."
  },
  SouthNode: {
    nom: 'nœud Sud', regit: "ce que tu sais déjà faire, ton réflexe",
    effet: "Dans une porte, le nœud Sud donne une facilité ancienne, presque trop familière. Elle est utile quand elle sert le présent, elle enferme quand elle sert à éviter d'avancer.",
    conscient: "En conscient, c'est une facilité que tu revendiques et que tu peux nommer.",
    inconscient: "En inconscient, c'est un automatisme que les autres voient avant toi, et qui te ramène souvent au même endroit."
  },
  Moon: {
    nom: 'Lune', regit: "la vie affective, le passé, ce qui te nourrit",
    effet: "Dans une porte, la Lune met une charge intime : elle relie la porte à l'enfance, aux lieux, aux personnes, à ce qui te touche sans que tu puisses l'expliquer.",
    conscient: "En conscient, elle dit ce que tu ressens et ce que tu cherches comme réconfort.",
    inconscient: "En inconscient, elle dit ce qui te nourrit sans que tu le saches, et ce qui te déstabilise quand ça manque."
  },
  Mercury: {
    nom: 'Mercure', regit: "la parole, l'échange, la façon dont tu relies",
    effet: "Dans une porte, Mercure la met en mots. Elle devient quelque chose que tu expliques, que tu écris, que tu transmets, et qui se précise quand tu en parles.",
    conscient: "En conscient, c'est un sujet dont tu parles naturellement.",
    inconscient: "En inconscient, c'est un sujet dont les autres te parlent, ou que tu abordes sans t'en rendre compte."
  },
  Venus: {
    nom: 'Vénus', regit: "ce que tu aimes, ce qui te met en valeur, la relation",
    effet: "Dans une porte, Vénus l'adoucit et la rend attirante. Elle indique aussi où tu peux plaire pour de mauvaises raisons, et où le goût sert de boussole.",
    conscient: "En conscient, elle montre ce que tu aimes et ce que tu sais rendre désirable.",
    inconscient: "En inconscient, elle montre ce que les autres trouvent aimable chez toi, parfois sans que tu le comprennes."
  },
  Mars: {
    nom: 'Mars', regit: "l'action, la poussée, la façon dont tu avances",
    effet: "Dans une porte, Mars donne une énergie de combat. Elle se manifeste dans l'effort, la vitesse, la franchise, et parfois dans la colère quand elle n'est pas canalisée.",
    conscient: "En conscient, c'est un endroit où tu agis volontairement, et où tu peux être direct.",
    inconscient: "En inconscient, c'est un endroit où tu réagis avant de réfléchir, et où ta force surprend les autres."
  },
  Jupiter: {
    nom: 'Jupiter', regit: "l'expansion, la confiance, la générosité",
    effet: "Dans une porte, Jupiter l'élargit. Elle prend de la place, elle attire les occasions et la bienveillance, avec un risque d'excès et de promesse trop grande.",
    conscient: "En conscient, c'est un endroit où tu vois grand et où tu oses.",
    inconscient: "En inconscient, c'est un endroit où la vie t'offre plus que prévu, et où tu peux te laisser emporter."
  },
  Saturn: {
    nom: 'Saturne', regit: "la limite, la discipline, la maturité",
    effet: "Dans une porte, Saturne met à l'épreuve. Elle demande du temps, de la rigueur, et elle devient très solide quand on ne triche pas avec elle. C'est souvent une compétence qui se mérite.",
    conscient: "En conscient, c'est un domaine où tu acceptes de travailler et où tu tiens.",
    inconscient: "En inconscient, c'est un domaine où tu redoutes le jugement, et où l'exigence vient des autres autant que de toi."
  },
  Uranus: {
    nom: 'Uranus', regit: "la rupture, l'inattendu, la liberté",
    effet: "Dans une porte, Uranus rend le fonctionnement imprévisible. La porte s'exprime par sauts, elle dérange les habitudes, les tiennes comme celles des autres, et elle ouvre des chemins que personne n'attendait.",
    conscient: "En conscient, c'est un endroit où tu revendiques ta différence.",
    inconscient: "En inconscient, c'est un endroit où les autres te trouvent imprévisible, et où tu changes sans prévenir."
  },
  Neptune: {
    nom: 'Neptune', regit: "le rêve, la sensibilité, la dissolution",
    effet: "Dans une porte, Neptune brouille et inspire en même temps. Elle donne du flou, de la porosité, et elle demande de vérifier plutôt que de croire ce qu'on ressent.",
    conscient: "En conscient, c'est un endroit où tu idéalises, et où ton intuition est réelle mais difficile à prouver.",
    inconscient: "En inconscient, c'est un endroit où les autres projettent sur toi, et où tu absorbes sans filtre."
  },
  Pluto: {
    nom: 'Pluton', regit: "la transformation, le pouvoir, ce qui remonte du fond",
    effet: "Dans une porte, Pluton donne de la profondeur. La porte se joue dans les moments de bascule, elle ne se raconte pas à moitié, et elle peut faire peur avant d'être une force.",
    conscient: "En conscient, c'est un endroit où tu vas au fond, et où tu ne supportes pas le superficiel.",
    inconscient: "En inconscient, c'est un endroit où les autres sentent une intensité chez toi, et où les rapports de force se rejouent."
  },
  chiron: {
    nom: 'Chiron', regit: "la blessure et la réparation, ce que tu sais soigner",
    effet: "Dans une porte, Chiron montre une faille et, dans le même mouvement, la capacité de réparer chez les autres ce qu'on n'a pas pu réparer pour soi. C'est un endroit où l'expérience devient une compétence.",
    conscient: "En conscient, tu connais la blessure et tu en parles volontiers.",
    inconscient: "En inconscient, la blessure agit sans que tu la nommes, et les autres viennent te chercher précisément là."
  },
  lilith: {
    nom: 'Lilith', regit: "la part sauvage, la colère ancienne, ce qui refuse de se plier",
    effet: "Dans une porte, Lilith ajoute une note de refus. Elle indique ce qui ne se négocie pas, ce qui se révolte quand on te demande de rentrer dans le rang, et ce qui garde ta liberté intacte.",
    conscient: "En conscient, tu sais ce que tu ne laisseras pas passer.",
    inconscient: "En inconscient, c'est ce qui sort malgré toi, souvent au mauvais moment, et qui révèle une limite juste."
  }
};

const ARTICLE = { Sun: 'Le Soleil', Earth: 'La Terre', Node: 'Le nœud Nord', SouthNode: 'Le nœud Sud', Moon: 'La Lune' };
const ORDRE = ['Sun', 'Earth', 'Node', 'SouthNode', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
const MOTS = [
  ['soleil', 'Sun'], ['terre', 'Earth'], ['lune', 'Moon'], ['mercure', 'Mercury'], ['venus', 'Venus'], ['mars', 'Mars'],
  ['jupiter', 'Jupiter'], ['saturne', 'Saturn'], ['uranus', 'Uranus'], ['neptune', 'Neptune'], ['pluton', 'Pluto'],
  ['chiron', 'chiron'], ['lilith', 'lilith']
];

const INTRO = "Ta carte lit treize planètes, chacune deux fois — en conscient et en inconscient, soit vingt-six activations : Soleil, Terre, nœud Nord, nœud Sud, Lune, Mercure, Vénus, Mars, Jupiter, Saturne, Uranus, Neptune, Pluton. Chiron et Lilith s'ajoutent, lus aussi deux fois, soit trente points en tout. La planète dit par quel canal l'énergie passe ; la porte dit ce qui passe.";
const COMBIEN = "Treize planètes — Soleil, Terre, nœud Nord, nœud Sud, Lune, Mercure, Vénus, Mars, Jupiter, Saturne, Uranus, Neptune, Pluton — chacune lue deux fois, en conscient et en inconscient : vingt-six activations. Chiron et Lilith s'ajoutent, eux aussi lus deux fois, soit trente points en tout.";

const nom = k => { const n = PLANETES[k].nom; return n.charAt(0).toUpperCase() + n.slice(1); };
const porte = a => 'porte ' + a.gate + (GATE_NAMES[a.gate] ? ' (' + GATE_NAMES[a.gate] + ')' : '') + ', ligne ' + a.line;

function actuels(c, k) {
  if (k === 'chiron') return [c.chiron && c.chiron.personnalite, c.chiron && c.chiron.design];
  if (k === 'lilith') return [c.lilith && c.lilith.personnalite, c.lilith && c.lilith.design];
  return [c.personality && c.personality[k], c.design && c.design[k]];
}

export function repondrePlanete(tc, c) {
  const q = tc;
  // La météo et le retour solaire ne sont pas des questions sur une planète.
  if (/\b(?:il fait|meteo|pleut|il pleuv|retour\s+solaire|retour\s+du\s+soleil|anniversaire)\b/.test(q)) return null;

  let cle = null;
  if (/\bnoeud\s+nord\b/.test(q)) cle = 'Node';
  else if (/\bnoeud\s+sud\b/.test(q)) cle = 'SouthNode';
  else if (/\bnode\b/.test(q) && /\bnord\b/.test(q)) cle = 'Node';
  else for (const [mot, k] of MOTS) { if (new RegExp('\\b' + mot + '\\b').test(q)) { cle = k; break; } }

  const DEMANDE = /\b(?:c'est quoi|qu'est-ce|c est quoi|qu est ce|signifie|veut dire|explique|definition|defini|definie|sert|fonctionne|marche|role|parle|que fait|que dit|quel est|quelle est|represente|symbolise|pourquoi|comment)\b/;
  const VOCAB = /\b(?:design\s+humain|cartes?|portes?|planetes?|conscients?|conscientes?|inconscients?|inconscientes?|activations?|hologenetique)\b/;
  const POSSESSIF = /\b(?:mon|ma|mes|ton|ta|son|sa)\s+(?:soleil|terre|lune|mercure|venus|mars|jupiter|saturne|uranus|neptune|pluton|chiron|lilith)\b/;

  if (cle) {
    // « C'est quoi Lilith et Chiron ? » garde sa réponse à elle (les deux points ensemble).
    if (cle === 'chiron' && /\blilith\b/.test(q)) return null;
    if (cle === 'lilith' && /\bchiron\b/.test(q)) return null;
    // Un nom seul suffit pour les planètes sans usage courant ; pas pour le soleil, la terre, la lune, mars ni Vénus (qui est aussi une séquence).
    const COURT_OK = ['Node', 'SouthNode', 'Mercury', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'chiron', 'lilith'];
    const court = q.trim().length <= 25 && COURT_OK.includes(cle);
    if (!(DEMANDE.test(q) || VOCAB.test(q) || POSSESSIF.test(q) || court)) return null;
    const p = PLANETES[cle];
    let s = (ARTICLE[cle] || nom(cle)) + ' régit ' + p.regit + '. ' + p.effet + ' ' + p.conscient + ' ' + p.inconscient;
    if (c) {
      const [a, b] = actuels(c, cle);
      if (a && b && a.gate) s += ' Sur ta carte — en conscient : ' + porte(a) + ' ; en inconscient : ' + porte(b) + '.';
      else s += ' Calcule ta carte en haut de cette page pour voir où elle tombe chez toi.';
    } else s += ' Calcule ta carte en haut de cette page pour voir où elle tombe chez toi.';
    return s;
  }

  // Les planètes en général : la liste, le compte, ou celles du visiteur.
  if (/\bplanetes?\b/.test(q)) {
    if (/\b(?:ciel|aujourd'hui|aujourd hui|transit|maintenant|en ce moment|astres)\b/.test(q)) return null;
    const sur = DEMANDE.test(q) || /\b(?:mes|les|toutes|quelles|combien|liste|treize|13)\b/.test(q) || q.trim().length <= 25;
    if (!sur) return null;
    if (/\bcombien\b/.test(q)) return COMBIEN;
    let s = INTRO;
    if (c) {
      const l = [];
      for (const k of ORDRE.concat(['chiron', 'lilith'])) { const [a, b] = actuels(c, k); if (a && b && a.gate) l.push(nom(k) + ' ' + a.gate + '.' + a.line + ' / ' + b.gate + '.' + b.line); }
      if (l.length) s += ' Sur ta carte, en conscient / inconscient : ' + l.join(' ; ') + '.';
    } else s += ' Calcule ta carte en haut de cette page pour voir tes propres positions.';
    return s;
  }
  return null;
}
