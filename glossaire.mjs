// glossaire.mjs — le vocabulaire resté sans réponse pour l'assistant du site : le mandala, les nœuds lunaires, l'assistant lui-même, les comptes personnels (« combien de portes ai-je activées ? »), le mode d'emploi et le résumé de la carte.
import { CNOM } from './composite.mjs';

const MANDALA = /\bmandala\b|\broue\s+(?:des\s+|de\s+)?(?:64\s+)?portes?\b/;
const HORS_MANDALA = /\b(?:velo|voiture|secours|dentaire|beurre|fortune|tourne|moulin|ferris|tapis|coloriage|de\s+la\s+chance)\b/;
const QUOI_MANDALA = "Le mandala, aussi appelé la roue des portes, est le cercle qui range les 64 portes autour de la carte, dans l'ordre du zodiaque. Chaque porte y occupe un secteur, avec son thème et son centre. Il sert surtout à situer les planètes d'un moment donné : le Soleil parcourt les 64 portes en une année, ce qui en fait une sorte de calendrier. Tu le reconnais sur les cartes complètes, autour du bodygraph.";

const NOEUD = /\bnoeuds?\s+lunaires?\b|\bnoeud\s+(?:nord|sud)\b/;
const HORS_NOEUD = /\b(?:cravate|mouchoir|probleme|papillon|de\s+la\s+langue)\b/;
const QUOI_NOEUD = "Les nœuds lunaires sont deux points calculés comme des planètes : là où l'orbite de la Lune coupe le plan de l'orbite terrestre. Le nœud Nord dit la direction que tu es là pour apprendre : ce qui te semble neuf, parfois maladroit aux débuts, et qui devient une force avec le temps. Le nœud Sud dit ce que tu maîtrises déjà d'instinct, ton réflexe, parfois trop familier. Dans ta carte, chacun occupe une porte et une ligne comme le Soleil : tu les trouves dans tes activations sous les noms « nœud Nord » et « nœud Sud ».";

const META = /\bqui\s+es[\s-]?tu\b|\btu\s+es\s+qui\b|\b(?:que|qu'est[-\s]?ce\s+que)\s+(?:tu\s+)?peux[\s-]?tu\s+faire\b|\bque\s+peux[\s-]?tu\s+faire\b|\bqu'est[-\s]?ce\s+que\s+tu\s+(?:peux|sais)\s+faire\b|\bcomment\s+tu\s+(?:marches?|fonctionnes?)\b|\ba\s+quoi\s+tu\s+sers\b|\bton\s+role\b/;
const QUOI_META = "Je suis l'assistant de lecture de cette page. Je réponds à partir de la carte calculée ici, rien qu'à partir d'elle : ton type, ton autorité, ton profil, tes centres, tes canaux, tes portes et leurs lignes, et le vocabulaire du design humain (croix, variables, circuits, mandala...). Pose ta question simplement, sans formule : « à quoi sert mon centre G ? », « c'est quoi un circuit ? », « quelles sont mes portes ? ».";

const HORS_AIDE = /\b(?:transit|retour\s+solaire|autorite|porte|portes|canal|canaux|centre|centres|profil|type|strategie|croix|variable|variables|sph[e]?re|spheres|circuit|circuits|aura|signature|ligne|lignes|penta|definition|planete|planetes|soleil|lune|design\s+humain)\b/;
const AIDE = /\bcomment\s+(?:ca\s+)?(?:marche|fonctionne)\b|\baide[-\s]?moi\b|\btu\s+peux\s+m'?aider\b|\bquelles?\s+questions?\b|\bquoi\s+(?:lui\s+)?demander\b|\bsais\s+pas\s+quoi\s+demander\b|\bque\s+puis[-\s]?je\s+demander\b|\bcomment\s+t'?utiliser\b|\bmode\s+d'?emploi\b/;
const MOT_AIDE = "Je lis ta carte avec toi : pose ta question simplement, comme tu la poserais à voix haute. Par exemple : « Pourquoi je m'épuise ? », « Comment je prends une bonne décision ? », « Quel est mon profil ? », « À quoi sert mon centre G ? », « Quelles sont mes portes ? », « C'est quoi un circuit ? », « C'est quoi le mandala ? ». Tu peux aussi taper le nom d'une porte (« porte 25 ») ou d'un canal (« canal 10-20 »).";

const SAVOIR = /\b(?:tu\s+sais|sais[-\s]?tu|que\s+sais[-\s]?tu)\s+(?:de|sur)\s+moi\b|\bsais\s+de\s+moi\b|\bdis[-\s]?moi\s+qui\s+je\s+suis\b|\bqui\s+suis[-\s]?je\b|\b(?:resume|montre|dis)[-\s]?moi\s+(?:ma\s+carte|tout)\b|\bma\s+carte\s+en\s+bref\b|\bresume\s+ma\s+carte\b|\bresume\s+ma\s+vie\b/;
function resumeCarte(c) {
  const n = k => CNOM[k] || k;
  const def = (c.definedCentres || []).map(n);
  const tous = ['head','ajna','throat','g','heart','spleen','sp','sacral','root'];
  const ouv = tous.filter(k => !(c.definedCentres || []).includes(k)).map(n);
  const ch = (c.channels || []).map(p => p[0] + '-' + p[1]);
  let s = "Ta carte dit, en bref : " + c.type + ", autorité " + String(c.autorite).toLowerCase() + ", profil " + c.profil + ", " + String(c.definition).toLowerCase() + ". Ton thème : " + ((c.ang ? c.ang + ' ' : '') + (c.crossName || 'ta croix')) + " (" + String(c.cross || '').split(' · ').slice(1).join(' · ') + ").";
  s += " Centres définis : " + (def.length ? def.join(', ') : 'aucun') + " ; centres ouverts : " + ouv.join(', ') + ".";
  s += ch.length ? " Canaux : " + ch.join(', ') + "." : " Aucun canal complet.";
  s += " Portes activées : " + (c.activatedGates || []).join(', ') + ".";
  if (c.vars) s += " Tes variables : " + ['determination','cognition','environnement','perspective','motivation','sens'].filter(k => c.vars[k]).map(k => c.vars[k].split(' · ')[0]).join(', ') + ".";
  return s;
}

// Les comptes du visiteur : « combien de portes ai-je activées ? » ne doit pas répondre « il y a soixante-quatre portes ».
export function repondreGlossaire(tc, c) {
  const q = tc;
  if (AIDE.test(q) && !HORS_AIDE.test(q)) return MOT_AIDE;
  if (SAVOIR.test(q)) return c ? resumeCarte(c) : "Calcule ta carte en haut de cette page et je te la résume en quelques lignes : type, autorité, profil, centres, canaux, portes.";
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
