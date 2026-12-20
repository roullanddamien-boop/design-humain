// etats.mjs — les trois états d'une clé génétique (ombre, don, siddhi) pour l'assistant du site.
// Phrases reprises de portes.html (chapeau) et du manuel business (chapitres 7 à 9).
export const ETATS = {
  ombre: { nom: "L'ombre", texte: "L'ombre, c'est la clé quand elle est subie : l'énergie fonctionne quand même, mais à l'envers, et elle use au lieu de servir. Au travail, quand une vente te coûte, c'est presque toujours une clé qui parle depuis son ombre : tu vends pour prouver plutôt que pour servir, et le client le sent." },
  don: { nom: "Le don", texte: "Le don, c'est la même clé quand elle est habitée : l'énergie devient une compétence. C'est ce que tu vends sans effort, ce que le client reçoit sans que tu aies à le vendre." },
  siddhi: { nom: "Le siddhi", texte: "Le siddhi, c'est le troisième état : la clé quand elle ne demande plus rien. L'ombre est subie, le don est habité, le siddhi est au-delà des deux." }
};

const TROIS = "Une porte n'est pas une qualité ni un défaut : c'est une façon de fonctionner, avec trois états — l'ombre quand elle est subie, le don quand elle est habitée, le siddhi quand elle ne demande plus rien.";

export function repondreEtat(tc, c) {
  const q = tc;
  if (/\btrois\s+etats\b|\b3\s+etats\b|\b(?:les|quels)\s+etats\s+d'une\s+(?:cle|porte)\b/.test(q)) return TROIS;
  const DEMANDE = /\b(?:c'est quoi|qu'est-ce|c est quoi|qu est ce|signifie|veut dire|explique|definition|defini|definie|sert|fonctionne|marche|role|parle)\b/;
  const CONTEXTE = /\b(?:cle|cles|gene|genes|porte|portes|etat|etats|siddhi|ombre|don|design\s+humain|humain)\b/;
  const sur = DEMANDE.test(q) || CONTEXTE.test(q) || q.trim().length <= 25;
  if (!sur) return null;
  // « siddhi » avant « don » : rien à voir, mais l'ordre reste lisible.
  if (/\bsiddhi\b/.test(q)) return ETATS.siddhi.texte;
  if (/\bombre\b/.test(q)) return ETATS.ombre.texte;
  if (/\bdons?\b/.test(q)) return ETATS.don.texte;
  return null;
}
