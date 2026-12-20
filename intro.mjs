// intro.mjs — la question de base : c'est quoi le design humain, à quoi ça sert.
// Les faits viennent du site (page d'accueil : 26 activations, neuf centres, variables et croix ; le calcul est local).
export const INTRO = "Le design humain, c'est une façon de lire ta naissance : ta date, ton heure et ton lieu donnent une carte avec 26 activations (des portes et leurs lignes), neuf centres, trente-six canaux, six variables et une croix. On y lit ton type, ton autorité, ton profil et ta définition. Ce que ça décrit n'est pas une étiquette : c'est comment tu décides, où tu t'épuises, et ce qui tient dans ton énergie. La carte se calcule dans ton navigateur, à partir des éphémérides JPL et de la roue des 64 portes.";

export function repondreIntro(tc) {
  const q = tc;
  if (!/\bdesign\s+humain\b|\b(?:cette|la|une)\s+carte\s+(?:design|du\s+design)\b/.test(q)) return null;
  const DEMANDE = /\b(?:c'est quoi|qu'est-ce|c est quoi|qu est ce|signifie|veut dire|explique|definition|defini|definie|sert|fonctionne|marche|role|parle|comment)\b/;
  const sur = DEMANDE.test(q) || q.trim().length <= 30;
  if (!sur) return null;
  // Une question sur un élément précis de la carte (« une porte en design humain », « un canal en design humain ») n'est pas la question de base : elle continue sa route vers son module.
  const SUJET = /\b(?:portes?|can(?:al|aux)|centres?|types?|autorites?|profils?|lignes?|variables?|croix|spheres?|sequences?|etats?|planetes?|couleurs?|tons?|bases?|bodygraph|definition|personnalite|signature|theme|dessin|strategie)\b/;
  if (SUJET.test(q)) return null;
  if (/\b(?:a\s+quoi\s+(?:ca\s+)?sert|pourquoi\s+faire|utilite)\b/.test(q)) return "Le design humain sert à te connaître par ta carte plutôt que par un test de personnalité : il dit comment tu prends une décision, où tu t'épuises, ce que tu portes en propre et ce que tu empruntes aux autres. Ici il est appliqué au business : tes offres, tes prix, ton rythme, tes associés, ta visibilité. " + INTRO;
  return INTRO;
}
