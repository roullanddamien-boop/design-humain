// origine.mjs — d'où vient le design humain : son fondateur, la date, et ce que le système emprunte.
// Faits recoupés sur plusieurs sources concordantes (Jovian Archive, biographie de Ra Uru Hu, encyclopédies) : Alan Robert Krakower, dit Ra Uru Hu, Canadien né à Montréal le 9 avril 1948, mort à Ibiza le 12 mars 2011 ; transmission rapportée par lui sur huit jours à partir du 3 janvier 1987 à Ibiza.

export const ORIGINE = "Le design humain a été fondé par Ra Uru Hu, de son vrai nom Alan Robert Krakower, un Canadien né à Montréal en 1948 et mort à Ibiza en 2011. Lui racontait qu'en janvier 1987, à Ibiza, une voix lui avait dicté le système en huit jours ; il l'a enseigné ensuite pendant près de vingt ans. C'est une synthèse récente, pas une tradition ancienne : elle reprend les 64 hexagrammes du Yi King pour les portes, l'arbre de vie de la Kabbale pour les canaux, les chakras pour les centres (sept, devenus neuf) et l'astrologie pour la position des planètes. Ra Uru Hu y a ajouté une idée à lui : chaque porte correspondrait à l'un des 64 codons de l'ADN.";

const RX = /\bqui\s+a\s+(?:invente|fonde|cree|ecrit|decouvert)\b|\bqui\s+l'?a\s+(?:invente|cree|fonde)\b|\b(?:d'?ou|de\s+ou)\s+(?:vient|viens|viennent|sort)\b|\bvient\s+d'?ou\b|\bhistoire\b|\b(?:origine|origines)\b|\b(?:depuis\s+quand|en\s+quelle\s+annee|quelle\s+annee|quelle\s+date)\b|\b(?:qui\s+est\s+|c'est\s+qui\s+|qui\s+etait\s+)ra\b|\bra\s+uru\s+hu\b|\bqui\s+a\s+(?:invente|fonde|cree)\s+(?:le\s+|la\s+)?(?:design|human)\b/;

export function repondreOrigine(tc) {
  const q = tc;
  if (/\bra\s+uru\s+hu\b/.test(q)) return ORIGINE;
  const design = /\bdesign\s+humain\b|\bhuman\s+design\b/.test(q);
  if (!design) return null;
  if (RX.test(q)) return ORIGINE;
  return null;
}
