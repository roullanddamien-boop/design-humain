// science.mjs — le design humain est-il une science ? Réponse franche : non validé scientifiquement, grille de lecture symbolique.
export const SCIENCE = "Le design humain n'est pas une science au sens strict : aucune étude clinique ne le valide et il n'est reconnu ni par la médecine ni par la psychologie. C'est une grille de lecture de soi, née en 1987, qui mêle des traditions symboliques (Yi King, astrologie, kabbale, chakras) et l'intuition de Ra Uru Hu. Ça ne veut pas dire vrai ou faux : ça se juge à l'usage. Prends ce qui t'éclaire et laisse le reste. Une carte n'est pas un diagnostic et ne remplace jamais un avis médical.";

const RX = /\b(?:scientifique|science|scientifiquement|fiable)\b|\b(?:prouve|prouvee|preuve|preuves|valide|validee|reconnu|reconnue|etude|etudes|clinique)\b/;
const DESIGN = /\bdesign\s+humain\b|\bhuman\s+design\b|\b(?:la\s+)?carte\b/;
const SANS_SUJET = /^(?:est[- ]ce\s+qu(?:e\s+c'?est|'?il\s+y\s+a)|c'?est|ca\b|ça\b)/;

export function repondreScience(tc) {
  const q = tc;
  if (!RX.test(q)) return null;
  if (!DESIGN.test(q) && !SANS_SUJET.test(q.trim())) return null;
  // Garde-fous : questions de santé ou de traitement.
  if (/\b(?:medecin|traitement|guerir|soigner|maladie|cancer|depression|anxiete|vaccin)\b/.test(q)) return null;
  return SCIENCE;
}
