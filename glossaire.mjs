// glossaire.mjs — le vocabulaire resté sans réponse pour l'assistant du site : le mandala, les nœuds lunaires, l'assistant lui-même, et les comptes personnels (« combien de portes ai-je activées ? »).

const MANDALA = /\bmandala\b|\broue\s+(?:des\s+|de\s+)?(?:64\s+)?portes?\b/;
const HORS_MANDALA = /\b(?:velo|voiture|secours|dentaire|beurre|fortune|tourne|moulin|ferris|tapis|coloriage|de\s+la\s+chance)\b/;
const QUOI_MANDALA = "Le mandala, aussi appelé la roue des portes, est le cercle qui range les 64 portes autour de la carte, dans l'ordre du zodiaque. Chaque porte y occupe un secteur, avec son thème et son centre. Il sert surtout à situer les planètes d'un moment donné : le Soleil parcourt les 64 portes en une année, ce qui en fait une sorte de calendrier. Tu le reconnais sur les cartes complètes, autour du bodygraph.";

const NOEUD = /\bnoeuds?\s+lunaires?\b|\bnoeud\s+(?:nord|sud)\b/;
const HORS_NOEUD = /\b(?:cravate|mouchoir|probleme|papillon|de\s+la\s+langue)\b/;
const QUOI_NOEUD = "Les nœuds lunaires sont deux points calculés comme des planètes : là où l'orbite de la Lune coupe le plan de l'orbite terrestre. Le nœud Nord dit la direction que tu es venu apprendre : ce qui te semble neuf, parfois maladroit aux débuts, et qui devient une force avec le temps. Le nœud Sud dit ce que tu maîtrises déjà d'instinct, ton réflexe, parfois trop familier. Dans ta carte, chacun occupe une porte et une ligne comme le Soleil : tu les trouves dans tes activations sous les noms « nœud Nord » et « nœud Sud ».";

const META = /\bqui\s+es[\s-]?tu\b|\btu\s+es\s+qui\b|\b(?:que|qu'est[-\s]?ce\s+que)\s+(?:tu\s+)?peux[\s-]?tu\s+faire\b|\bque\s+peux[\s-]?tu\s+faire\b|\bqu'est[-\s]?ce\s+que\s+tu\s+(?:peux|sais)\s+faire\b|\bcomment\s+tu\s+(?:marches?|fonctionnes?)\b|\ba\s+quoi\s+tu\s+sers\b|\bton\s+role\b/;
const QUOI_META = "Je suis l'assistant de lecture de cette page. Je réponds à partir de la carte calculée ici, rien qu'à partir d'elle : ton type, ton autorité, ton profil, tes centres, tes canaux, tes portes et leurs lignes, et le vocabulaire du design humain (croix, variables, circuits, mandala...). Pose ta question simplement, sans formule : « à quoi sert mon centre G ? », « c'est quoi un circuit ? », « quelles sont mes portes ? ».";

// Les comptes du visiteur : « combien de portes ai-je activées ? » ne doit pas répondre « il y a soixante-quatre portes ».
export function repondreGlossaire(tc, c) {
  const q = tc;
  if (MANDALA.test(q) && !HORS_MANDALA.test(q)) return QUOI_MANDALA;
  if (NOEUD.test(q) && !HORS_NOEUD.test(q)) return QUOI_NOEUD;
  if (META.test(q)) return QUOI_META;
  const m = q.match(/\bcombien\s+(?:de\s+|d'\s*)?(portes?|canaux?|centres?)\b/);
  const perso = /\b(?:ai[\s-]?je|j'?ai|est[\s-]?ce\s+que\s+j'?ai|dans\s+ma\s+carte|sur\s+ma\s+carte|pour\s+moi)\b/.test(q);
  if (m && perso) {
    const k = m[1];
    if (!c) return "Calcule ta carte en haut de cette page : je pourrai alors te dire combien de " + k + " " + (/^porte|^can/.test(k) ? (/^porte/.test(k) ? "sont activées" : "sont complets") : "sont définis") + " chez toi.";
    if (/^porte/.test(k)) {
      const g = (c.activatedGates || []).slice();
      return "Ta carte active " + g.length + " portes différentes sur les 64 : " + g.join(', ') + ". Chacune s'écrit avec sa ligne, comme 10.3 ; c'est la ligne qui dit comment la porte se vit chez toi.";
    }
    if (/^can(al|aux)/.test(k)) {
      const ch = (c.channels || []).map(p => p[0] + '-' + p[1]);
      return ch.length ? "Ta carte compte " + ch.length + " " + (ch.length > 1 ? "canaux complets" : "canal complet") + " : " + ch.join(', ') + ". Un canal complet, ce sont deux portes reliées : c'est une compétence stable." : "Ta carte ne compte aucun canal complet : deux portes ne sont jamais reliées entre elles. Tes compétences passent par les portes seules, et par le contact.";
    }
    const def = c.definedCentres || [];
    const tous = ['head','ajna','throat','g','heart','spleen','solar','sacral','root'];
    return "Ta carte compte " + def.length + " centre" + (def.length > 1 ? "s" : "") + " défini" + (def.length > 1 ? "s" : "") + " et " + (tous.length - def.length) + " ouvert" + (tous.length - def.length > 1 ? "s" : "") + ". Les définis sont stables chez toi ; les ouverts se colorent des autres.";
  }
  return null;
}
