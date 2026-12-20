// liens.mjs — les cartes à deux et la carte de groupe (Penta) pour l'assistant du site.
// Les phrases viennent de la page publique liens.html (« Quatre configurations » et « La carte du groupe »).
export const CONFIGS = {
  'electromagnetique': {
    nom: "Électromagnétique",
    sous: "une moitié chacun",
    texte: "Le canal ne vit que dans la rencontre. Un seul de vous porte la première porte, l'autre porte la seconde. Le canal existe quand vous êtes ensemble, et s'éteint quand vous vous séparez. C'est l'attirance, souvent ce qui a fait se rencontrer deux personnes au départ. Au travail : réunis, vous produisez quelque chose qu'aucun ne produit seul. Le piège est de se reprocher de ne pas y arriver en solo, alors que ce canal n'a jamais été à vous."
  },
  'compagnonnage': {
    nom: "Compagnonnage",
    sous: "les deux l'ont en entier",
    texte: "Vous fonctionnez pareil sur ce sujet. Vous portez le même canal, complet, chacun de votre côté. Ça va vite, personne n'a besoin d'expliquer, et vous vous reconnaissez dans la façon de faire de l'autre. Le revers : personne ne réveille l'autre. Une erreur commune n'est vue par personne, et une habitude partagée s'installe sans contradicteur."
  },
  'dominance': {
    nom: "Dominance",
    sous: "la même porte, portée en simple",
    texte: "Même point fixe, même angle mort. Vous portez tous les deux la même porte, seule, sans la seconde qui la relierait à un centre. Vous avez le même réflexe, la même manière de tenir un sujet. Ce que ça donne : dans un couple, c'est souvent le sujet qui tourne en boucle ; dans une équipe, l'aveuglement partagé que personne ne signale. Nommer la porte aide plus que d'essayer de se corriger."
  },
  'compromis': {
    nom: "Compromis",
    sous: "un seul le tient en entier",
    texte: "L'un tient le canal, l'autre y touche. L'un porte les deux portes, l'autre en porte une seule. Le premier entraîne, le second s'ajuste ou subit. C'est une configuration fréquente, et la plus mal vécue quand elle n'est pas dite. Ce qui marche : que le porteur nomme le canal comme le sien, et que l'autre dise ce qu'il y apporte. Sans ça, celui qui touche se sent en trop, ou conteste un canal qui n'est pas le sien."
  }
};

export const QUATRE = "Quatre configurations suffisent à lire une rencontre : électromagnétique — une moitié chacun ; compagnonnage — les deux l'ont en entier ; dominance — la même porte, portée en simple ; compromis — un seul le tient en entier. Elles ne disent pas si deux personnes s'aiment ou si un projet va tenir : elles disent qui apporte quoi, et où l'angle mort est partagé.";

export const NOTIONS = [
  { id: 'groupe-canaux-nes',
    nom: "Les canaux nés de la rencontre",
    rx: /\bcan(?:al|aux)\s+(?:nes?|crees?|issus?)\s+(?:de|par|dans)\s+(?:la|une)\s+rencontre\b|\bcan(?:al|aux)\s+(?:qui\s+n'existent|nes?\s+a\s+plusieurs)\b/,
    texte: "Trois personnes apportent chacune une porte, et un canal se forme. Aucune ne l'a seule : le groupe le crée, et il disparaît quand le groupe se sépare. C'est ce qui explique qu'une équipe trouve une idée qu'aucun de ses membres n'aurait eue seul." },
  { id: 'groupe-canaux-portes-seul',
    nom: "Les canaux portés en entier par une seule personne",
    rx: /\bcan(?:al|aux)\s+(?:portes?\s+)?(?:en\s+entier\s+)?par\s+une\s+(?:seule\s+)?personne\b|\bcan(?:al|aux)\s+(?:portes?\s+)?par\s+un\s+seul\b|\bcan(?:al|aux)\s+portes?\s+en\s+entier\s+par\s+une\s+seule\b|\b(?:un|le)\s+role\s+que\s+personne\s+n'a\s+attribue\b/,
    texte: "Le groupe les tient pour acquis. La personne qui les porte est celle à qui l'on demande, sans le dire, de les assumer. C'est la source la plus fréquente d'épuisement dans une équipe : un rôle que personne n'a attribué et que tout le monde utilise." },
  { id: 'groupe-canaux-a-moitie',
    nom: "Les canaux restés à moitié",
    rx: /\bcan(?:al|aux)\s+(?:restes?\s+a\s+moitie|a\s+moitie)\b|\bcan(?:al|aux)\s+restes?\s+a\s+moitie\b/,
    texte: "Le groupe y touche sans le définir. Personne ne tient la zone, et les rôles s'y cherchent. C'est là qu'un accord explicite vaut mieux qu'une bonne volonté : qui décide, qui tranche, qui porte." },
  { id: 'groupe-centres-definis',
    nom: "Les centres définis par le groupe",
    rx: /\bcentres?\s+(?:definis?|definie)?\s*par\s+le\s+groupe\b|\bcentres?\s+definis?\s+a\s+plusieurs\b/,
    texte: "Un centre peut être défini à plusieurs alors qu'il est ouvert chez chacun. Le groupe décide alors d'une façon que personne n'a seul, et qui s'éteint quand on rentre chez soi. Utile à savoir avant de croire qu'on a changé." },
  { id: 'groupe-apport-propre',
    nom: "Ce que chacun apporte en propre",
    rx: /\bapporte\s+en\s+propre\b|\bcontribution\s+non\s+remplacable\b|\bportes?\s+que\s+personne\s+d'autre\s+ne\s+porte\b/,
    texte: "Les portes que personne d'autre ne porte. C'est la contribution non remplaçable : celle qu'il faut nommer pour que la personne ne se sente pas là par hasard, et pour que le groupe sache ce qu'il perdrait." }
];

const CINQ = "La carte réunie montre cinq choses qu'aucune carte individuelle ne montre : les canaux nés de la rencontre ; les canaux portés en entier par une seule personne ; les canaux restés à moitié ; les centres définis par le groupe ; ce que chacun apporte en propre. Le groupe ne fonctionne pas comme la somme de ses membres.";

// La phrase pose-t-elle une question sur la notion, ou est-elle assez courte pour être une requête ?
const DEMANDE = /\b(?:c'est quoi|qu'est-ce|c est quoi|qu est ce|signifie|veut dire|explique|definition|defini|definie|fonctionne|marche|cadre|notion|concept|configuration)\b/;
const CONTEXTE = /\b(?:canal|canaux|relation|rencontre|couple|duo|equipe|groupe|configuration|penta)\b/;

function surLaNotion(tc) {
  return DEMANDE.test(tc) || CONTEXTE.test(tc) || tc.trim().length <= 30;
}

export function repondreLien(tc) {
  const q = tc;
  // Les quatre configurations, en une phrase, puis chacune en détail.
  if (/\b(?:quatre|4)\s+(?:configurations?|relations?|facons?)\b|\bconfigurations?\s+(?:a\s+deux|d'une\s+rencontre|de\s+la\s+rencontre)\b|\bcomment\s+se\s+lit\s+une\s+rencontre\b|\bles\s+configurations?\s+d'un\s+canal\b/.test(q)) return QUATRE;
  const CFG = [[/\belectromagnet(?:ique|iques|isme)\b/, 'electromagnetique'], [/\bcompagnonnage\b/, 'compagnonnage'], [/\bdominance\b/, 'dominance'], [/\bcompromis\b/, 'compromis']];
  for (const [rx, cle] of CFG) {
    if (!rx.test(q)) continue;
    // « compagnonnage » et « électromagnétique » sont des termes trop précis pour être pris par hasard : ils répondent toujours.
    if (!surLaNotion(q) && cle !== 'compagnonnage' && cle !== 'electromagnetique') return null;
    const C = CONFIGS[cle];
    return C.nom + " — " + C.sous + " : " + C.texte + " La carte à deux, sur cette page, dit laquelle vous concerne.";
  }
  // Les cinq choses de la carte du groupe, puis chacune en détail.
  if (/\b(?:cinq|5)\s+(?:choses|points)\b|\bque\s+montre\s+(?:la\s+)?carte\s+(?:de\s+|du\s+)?groupe\b/.test(q)) return CINQ;
  for (const n of NOTIONS) if (n.rx.test(q)) return n.nom + " : " + n.texte + " C'est l'une des cinq choses que montre la carte du groupe.";
  return null;
}
