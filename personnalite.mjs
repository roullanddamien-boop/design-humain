// personnalite.mjs — la personnalité et le design (les deux calculs, les 88 degrés) pour l'assistant du site.
// Le calcul est celui de chart.mjs : la personnalité au moment de la naissance, le design quand le Soleil était 88° plus tôt.

export const DEUX = "Ta carte se lit deux fois. La personnalité, c'est le ciel à l'instant de ta naissance : ce que tu sais de toi, ce que tu peux en dire. Le design, c'est le ciel quand le Soleil était 88 degrés plus tôt, soit environ 88 jours avant ta naissance, un peu moins de trois mois : ce que tu ne vois pas de toi, ce que ton corps porte et que les autres perçoivent. Chaque planète est lue deux fois : treize activations conscientes, treize inconscientes.";

export const QUATREVINGT = "Le design se calcule au moment où le Soleil était 88 degrés plus tôt sur la roue, c'est-à-dire environ 88 jours avant ta naissance, un peu moins de trois mois. C'est la convention du design humain : à cet instant, ce n'est plus ton histoire consciente qui est lue, mais ton corps, ton hérédité, ce que tu ne connais pas de toi.";

const MOTS = "En clair : la personnalité est la colonne consciente (ce que tu dis de toi), le design la colonne inconsciente (ce que les autres voient de toi, et que tu découvres quand on te le nomme).";

export function repondrePersonnalite(tc, c) {
  const q = tc;
  if (/\b88\b|\bquatre[- ]vingt[- ]huit\b/.test(q)) return QUATREVINGT;
  const pers = /\bpersonnalites?\b/.test(q);
  const design = /\bdesign\b/.test(q) && !/\bdesign\s+humain\b/.test(q);
  const cons = /\b(?:conscient|consciente|conscientes|inconscient|inconsciente|inconscientes|subconscient|subconsciente|subconscientes)\b/.test(q);
  if (!pers && !design && !cons) return null;
  // Le design dans son sens ordinaire (métier, graphisme) n'est pas le design de la carte.
  if (!pers && /\b(?:clients?|vendre|vends|vente|studio|graphique|web|site|metier|job|travail|marque|logo|produit|offre|facturer|prix)\b/.test(q)) return null;
  const QUESTION = /\b(?:c'est quoi|qu'est-ce|c est quoi|qu est ce|signifie|veut dire|explique|difference|differenc|definition|defini|definie|role|sert|pourquoi|comment|quelle|quel|design\s+humain)\b/;
  if (!(QUESTION.test(q) || q.trim().length <= 30)) return null;
  const ensemble = (pers && design) || cons;
  let s;
  if (ensemble) s = DEUX;
  else if (pers) s = "La personnalité, c'est le ciel à l'instant de ta naissance : ce que tu sais de toi, ce que tu peux en dire. Elle donne treize activations conscientes, une par planète.";
  else s = "Le design, c'est le ciel quand le Soleil était 88 degrés plus tôt, soit environ 88 jours avant ta naissance : ce que tu ne vois pas de toi, ce que ton corps porte et que les autres perçoivent. Il donne treize activations inconscientes, une par planète.";
  if (c && c.personality && c.personality.Sun && c.design && c.design.Sun) {
    const ps = c.personality.Sun, ds = c.design.Sun;
    s += ' Sur ta carte : le Soleil de la personnalité est la porte ' + ps.gate + ', ligne ' + ps.line + ' ; le Soleil du design la porte ' + ds.gate + ', ligne ' + ds.line + '.';
  } else {
    s += ' Calcule ta carte en haut de cette page pour voir tes deux colonnes.';
  }
  if (ensemble) s += ' ' + MOTS;
  return s;
}
