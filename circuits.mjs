// circuits.mjs — les circuits (familles de canaux) pour l'assistant du site.
// Composition des circuits : sources concordantes (human-design-online.com/en/circuits, sacral.app/circuits, humdes.com).
export const CIRCUITS = {
  connaissance: { nom: "la Connaissance", famille: "individuel", canaux: ["1-8","2-14","3-60","12-22","20-57","23-43","24-61","28-38","39-55"],
    quoi: "La Connaissance est le grand circuit individuel (9 canaux). Son thème : comprendre par soi-même et apporter quelque chose de nouveau. C'est l'énergie de la mutation, de l'inspiration, de la lutte, de l'émotion et de l'intuition dite à voix haute. Elle avance par à-coups, pas par routine : elle a besoin de surprendre pour créer." },
  centrage: { nom: "le Centrage", famille: "individuel", canaux: ["10-34","25-51"],
    quoi: "Le Centrage (2 canaux) est le second versant individuel : rester soi-même sous pression. Il donne la force d'agir selon ses propres convictions (10-34) et d'oser passer le premier (25-51)." },
  integration: { nom: "l'Intégration", famille: "individuel", canaux: ["10-20","10-57","20-34","34-57"],
    quoi: "L'Intégration (4 canaux) relie les portes 10, 20, 34 et 57 : c'est la famille de l'autonomie et de l'action dans l'instant. Ceux qui la portent se débrouillent seuls, vite, et préfèrent faire que demander." },
  ego: { nom: "l'Ego", famille: "tribal", canaux: ["19-49","21-45","26-44","32-54","37-40"],
    quoi: "Le circuit tribal de l'Ego (5 canaux) est celui de la volonté, de la valeur et des ressources : travailler, gagner, promettre, recevoir en retour, tenir les accords qui font tenir un groupe." },
  defense: { nom: "la Défense", famille: "tribal", canaux: ["6-59","27-50"],
    quoi: "Le circuit tribal de la Défense (2 canaux) veille sur la proximité et le soin : fonder une famille, protéger les siens, garder ce qui compte." },
  logique: { nom: "la Logique", famille: "collectif", canaux: ["4-63","5-15","7-31","9-52","16-48","17-62","18-58"],
    quoi: "Le circuit collectif de la Logique (7 canaux) comprend en testant : douter, prouver, corriger, puis transmettre une méthode fiable. Il regarde l'avenir." },
  abstrait: { nom: "l'Abstrait, aussi appelé Sensoriel", famille: "collectif", canaux: ["11-56","13-33","29-46","30-41","35-36","42-53","47-64"],
    quoi: "Le circuit collectif de l'Abstrait, aussi appelé Sensoriel (7 canaux) comprend en vivant : l'expérience d'abord, le sens après. Il se souvient du passé et raconte ce qu'il a appris." }
};

const FAMILLES = {
  individuel: { nom: "la famille individuelle", quoi: "Elle apporte du nouveau et suit son propre chemin : la Connaissance (9 canaux), le Centrage (2) et l'Intégration (4).", circuits: ["connaissance","centrage","integration"] },
  tribal: { nom: "la famille tribale", quoi: "Elle tient la communauté : l'Ego (5 canaux), pour la volonté et les ressources, et la Défense (2), pour la proximité et le soin.", circuits: ["ego","defense"] },
  collectif: { nom: "la famille collective", quoi: "Elle comprend et partage : la Logique (7 canaux), qui teste et prouve, et l'Abstrait (7), qui vit puis raconte.", circuits: ["logique","abstrait"] }
};

const norm = ch => String(ch[0]) + "-" + String(ch[1]);
const deLaCarte = (c, cle) => !!(c && Array.isArray(c.channels) && c.channels.some(ch => norm(ch) === cle || (String(ch[1]) + "-" + String(ch[0])) === cle));

function perso(c, canaux) {
  if (!c || !Array.isArray(c.channels)) return " Calcule ta carte en haut de cette page pour savoir lesquels tu portes.";
  const miens = canaux.filter(k => deLaCarte(c, k));
  if (!miens.length) return " Sur ta carte, tu ne portes aucun canal complet de ce circuit.";
  return " Sur ta carte, tu portes " + miens.length + " canal" + (miens.length > 1 ? "x" : "") + " de ce circuit : " + miens.join(", ") + ".";
}

function persoFamille(c, cle) {
  if (!c || !Array.isArray(c.channels)) return " Calcule ta carte en haut de cette page pour savoir lesquels tu portes.";
  const tous = FAMILLES[cle].circuits.flatMap(k => CIRCUITS[k].canaux);
  const miens = tous.filter(k => deLaCarte(c, k));
  if (!miens.length) return " Sur ta carte, tu ne portes aucun canal complet de cette famille.";
  return " Sur ta carte, tu portes " + miens.length + " canal" + (miens.length > 1 ? "x" : "") + " de cette famille : " + miens.join(", ") + ".";
}

const MOT = /\bcircuit/;
const HORS = /\b(?:electrique|court|distribution|imprimerie|imprimer|voiture|auto|eau|gaz|touristique|telecom|imprimer)\b/;

export function repondreCircuit(tc, c) {
  if (!MOT.test(tc) || HORS.test(tc)) return null;
  let cle = null;
  for (const k of Object.keys(CIRCUITS)) {
    const n = CIRCUITS[k].nom.toLowerCase();
    const mots = k;
    if (new RegExp("\\bcircuit[^.]*\\b" + (k === "abstrait" ? "(?:abstrait|sensoriel)" : k === "integration" ? "integration" : k === "ego" ? "ego" : k === "defense" ? "defense" : k === "logique" ? "logique" : k === "centrage" ? "centrage" : "connaissance") + "\\b").test(tc)) { cle = k; break; }
  }
  if (cle) return CIRCUITS[cle].quoi + perso(c, CIRCUITS[cle].canaux);
  let fam = null;
  if (/\bcircuit\w*\s+(?:individuel|individuelle)\b/.test(tc)) fam = "individuel";
  else if (/\bcircuit\w*\s+(?:tribal|tribale)\b/.test(tc)) fam = "tribal";
  else if (/\bcircuit\w*\s+(?:collectif|collective)\b/.test(tc)) fam = "collectif";
  if (fam) { const nn = FAMILLES[fam].nom; return nn[0].toUpperCase() + nn.slice(1) + " regroupe " + FAMILLES[fam].circuits.length + " circuits. " + FAMILLES[fam].quoi + persoFamille(c, fam); }
  // Question générale : les trois familles, puis les canaux du visiteur.
  let s = "Un circuit, en design humain, est une famille de canaux qui travaillent ensemble sur un même thème. Les 36 canaux se rangent en trois familles. L'individuel (15 canaux) apporte du nouveau : la Connaissance (9 : 1-8, 2-14, 3-60, 12-22, 20-57, 23-43, 24-61, 28-38, 39-55), le Centrage (2 : 10-34, 25-51) et l'Intégration (4 : 10-20, 10-57, 20-34, 34-57). Le tribal (7 canaux) tient la communauté : l'Ego (5 : 19-49, 21-45, 26-44, 32-54, 37-40) et la Défense (2 : 6-59, 27-50). Le collectif (14 canaux) comprend et partage : la Logique (7 : 4-63, 5-15, 7-31, 9-52, 16-48, 17-62, 18-58) et l'Abstrait, aussi appelé Sensoriel (7 : 11-56, 13-33, 29-46, 30-41, 35-36, 42-53, 47-64). Aucun circuit n'est meilleur qu'un autre : chacun dit ce que ton énergie cherche à faire.";
  if (c && Array.isArray(c.channels)) {
    const morceaux = [];
    for (const k of Object.keys(CIRCUITS)) {
      const miens = CIRCUITS[k].canaux.filter(x => deLaCarte(c, x));
      if (miens.length) morceaux.push(CIRCUITS[k].nom + " : " + miens.join(", "));
    }
    s += morceaux.length ? " Sur ta carte, tes canaux complets se rangent ainsi : " + morceaux.join(" ; ") + "." : " Sur ta carte, tu ne portes aucun canal complet ; tes circuits s'expriment par les portes seules.";
  } else s += " Calcule ta carte en haut de cette page pour voir à quels circuits appartiennent tes canaux.";
  return s;
}
