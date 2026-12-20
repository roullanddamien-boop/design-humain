// porte.mjs — la définition d'une porte (et non d'une porte numérotée), pour l'assistant du site.
// Phrases reprises de la page portes.html et du moteur : la porte est un thème à trois états, lu sur six lignes.
export function repondrePorteDef(tc, c) {
  const q = tc;
  if (!/\bportes?\b/.test(q)) return null;
  // Une porte numérotée (« porte 25 ») est traitée avant ; une liste de portes activées garde sa réponse.
  if (/\bporte\s*(?:n\s*[°o]\s*)?\d/.test(q)) return null;
  if (/\b(?:mes|quelles)\s+portes\b|\bportes?\s+(?:sont\s+)?activee?s?\b|\bquelles?\s+(?:sont\s+)?(?:mes|les)\s+portes\b/.test(q)) return null;
  // Une porte au sens ordinaire, ou la question du nombre de portes (réponse des nombres).
  if (/\bcombien\b/.test(q)) return null;
  if (/porte[\s-]?monnaie|porte\s+(?:de\s+)?(?:(?:mon|ma|mes|notre|son|sa|ce|cette)\s+)?(?:sortie|entree|or|immeuble|maison|bureau|chambre|cuisine|salle|voiture|garage|jardin|cave|grenier)\b/.test(q)) return null;
  const DEMANDE = /\b(?:c'est quoi|qu'est-ce|c est quoi|qu est ce|signifie|veut dire|explique|definition|defini|definie|sert|fonctionne|marche|role|parle|a quoi sert)\b/;
  const sur = DEMANDE.test(q) || /\bdesign\s+humain\b/.test(q) || q.trim().length <= 22;
  if (!sur) return null;
  const INTRO = "Une porte, c'est l'un des 64 thèmes du dessin, numérotés de 1 à 64 et nommés (la 25, Innocence ; la 10, Comportement du soi…). Une porte n'est pas une qualité ni un défaut : c'est une façon de fonctionner, avec trois états — l'ombre quand elle est subie, le don quand elle est habitée, le siddhi quand elle ne demande plus rien. Elle se lit sur six lignes : la ligne dit de quelle façon le thème se vit.";
  if (!c) return INTRO + ' Calcule ta carte en haut de cette page pour voir quelles portes sont activées chez toi, puis demande par exemple « porte 25 ».';
  const n = [...new Set((c.activatedGates || []))].length;
  return INTRO + ' Sur ta carte : ' + n + ' portes différentes sont activées, celles où une planète se trouvait au moment de ta naissance. Demande par exemple « porte 25 » pour en développer une.';
}
