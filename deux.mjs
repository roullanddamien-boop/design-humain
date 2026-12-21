// deux.mjs — la carte composite (carte à deux, carte de relation) pour l'assistant du site.
// Faits : la page d'accueil, section « Ce que vos deux cartes font ensemble », et composite.mjs (relation()).
export const QUOI = "La carte composite — on dit aussi la carte à deux — se calcule en superposant deux cartes : on réunit toutes les portes que chacun a activées et on regarde ce que l'ensemble dessine. Elle ne remplace pas ta carte : elle montre ce qui se passe quand vous êtes ensemble, et ce qui n'existe que là.";

export const QUATRE = "On y lit quatre choses : l'électromagnétique, un canal dont chacun porte une moitié et qui ne s'allume que réuni — c'est l'attirance ; le compagnonnage, le même canal entier chez les deux, où vous fonctionnez pareil sans réveiller l'autre ; la dominance, la même porte portée seule par les deux, même point fixe et même angle mort ; le compromis, un canal qu'un seul tient en entier, et où l'autre s'ajuste.";

const SUR_LA_CARTE = /\bcarte\s+(?:composite|a deux|de relation|de couple|du couple|d'un couple|d'une relation)\b|\bcomposite\b|\b(carte|cartes)\s+(?:a|de)\s+(?:deux|2)\b|\bcarte\s+de\s+toi\s+et\s+moi\b/;
// Ce qui n'est pas la carte à deux : la carte bancaire, un jeu de cartes, une carte de visite.
const HORS_SUJET = /\b(?:bancaire|credit|visite|fidelite|jeu|jouer|restaurant|monde|geo|ign|postale|identite|electorale|vitale|grise|noire|memoire|sd)\b/;

export function repondreDeux(tc) {
  if (!SUR_LA_CARTE.test(tc) || HORS_SUJET.test(tc)) return null;
  let s = QUOI + " " + QUATRE;
  s += " Sur cette page, la section « Ce que vos deux cartes font ensemble » la calcule pour toi et la personne de ton choix : il suffit de saisir son nom, sa date, son heure et son lieu de naissance. Tu peux ensuite télécharger la carte et lire le texte qui l'accompagne.";
  return s;
}
