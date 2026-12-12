// Les 192 croix d'incarnation — table de référence.
// Noms : designhumainpourtous.fr, corrigés et homogénéisés (voir croix-test.mjs).
// L'angle dépend du seul profil ; le quartet de portes se calcule (Soleil/Terre × naissance/design).

export const CROIX_RA = {
  "1,2,7,13": "du Sphinx",
  "3,50,56,60": "des Lois",
  "4,23,43,49": "de l'Explication",
  "5,35,63,64": "de la Conscience",
  "6,11,12,36": "de l'Éden",
  "8,14,29,30": "de la Contagion",
  "9,16,37,40": "de la Planification",
  "10,15,25,46": "du Vaisseau de l'Amour",
  "17,18,52,58": "du Service",
  "19,24,33,44": "des Quatre Chemins",
  "20,34,55,59": "du Phénix endormi",
  "21,38,39,48": "de la Tension",
  "22,26,45,47": "de l'Autorité",
  "27,28,31,41": "de l'Inattendu",
  "32,42,61,62": "de Maya",
  "51,53,54,57": "de la Pénétration"
};

export const CROIX_LA = {
  "1,2": "du Défi",
  "3,50": "des Souhaits",
  "4,49": "de la Révolution",
  "5,35": "de la Séparation",
  "6,36": "du Plan matériel",
  "7,13": "des Masques",
  "8,14": "de l'Incertitude",
  "9,16": "de l'Identification",
  "10,15": "de la Prévention",
  "11,12": "de l'Éducation",
  "17,18": "du Bouleversement",
  "19,33": "du Raffinement",
  "20,34": "de la Dualité",
  "21,48": "de l'Effort",
  "22,47": "de la Divulgation",
  "23,43": "du Dévouement",
  "24,44": "de l'Incarnation",
  "25,46": "de la Guérison",
  "26,45": "de la Confrontation",
  "27,28": "de l'Alignement",
  "29,30": "de l'Industrie",
  "31,41": "de l'Alpha",
  "32,42": "de la Limitation",
  "37,40": "de la Migration",
  "38,39": "de l'Individualisme",
  "51,57": "du Clairon",
  "52,58": "des Demandes",
  "53,54": "des Cycles",
  "55,59": "de l'État d'âme",
  "56,60": "de la Distraction",
  "61,62": "de l'Obscurantisme",
  "63,64": "de la Domination"
};

export const CROIX_JX = {
  "1": "de l'Expression de soi",
  "2": "du Conducteur",
  "3": "de la Mutation",
  "4": "de l'Expression des formules",
  "5": "des Habitudes",
  "6": "du Conflit",
  "7": "de l'Interaction",
  "8": "de la Contribution",
  "9": "de la Focalisation",
  "10": "du Comportement",
  "11": "des Idées",
  "12": "de l'Éloquence",
  "13": "de l'Écoute",
  "14": "de l'Autonomisation",
  "15": "des Extrêmes",
  "16": "de l'Expérimentation",
  "17": "des Opinions",
  "18": "de la Correction",
  "19": "du Besoin",
  "20": "du Moment présent",
  "21": "du Contrôle",
  "22": "de la Grâce",
  "23": "de l'Intégration",
  "24": "de la Rationalisation",
  "25": "de l'Innocence",
  "26": "du Tricheur",
  "27": "de la Bienveillance",
  "28": "des Risques",
  "29": "de l'Engagement",
  "30": "du Destin",
  "31": "de l'Influence",
  "32": "de la Conservation",
  "33": "de la Retraite",
  "34": "du Pouvoir",
  "35": "de l'Expérience",
  "36": "de la Crise",
  "37": "des Négociations",
  "38": "de l'Opposition",
  "39": "de la Provocation",
  "40": "du Démenti",
  "41": "de la Fantaisie",
  "42": "de l'Accomplissement",
  "43": "de la Perspicacité",
  "44": "de la Vigilance",
  "45": "de la Possession",
  "46": "de la Coïncidence",
  "47": "de l'Oppression",
  "48": "de la Profondeur",
  "49": "des Principes",
  "50": "des Valeurs",
  "51": "du Choc",
  "52": "de l'Immobilité",
  "53": "des Commencements",
  "54": "de l'Ambition",
  "55": "des Humeurs",
  "56": "de la Stimulation",
  "57": "de l'Intuition",
  "58": "de la Vitalité",
  "59": "de la Stratégie",
  "60": "de la Limitation",
  "61": "de la Pensée",
  "62": "du Détail",
  "63": "des Doutes",
  "64": "de la Confusion"
};

export const ANGLE_BY_PROFILE = {
  "1/3": "RA",
  "1/4": "RA",
  "2/4": "RA",
  "2/5": "RA",
  "3/5": "RA",
  "3/6": "RA",
  "4/6": "RA",
  "4/1": "JX",
  "5/1": "LA",
  "5/2": "LA",
  "6/2": "LA",
  "6/3": "LA"
};

export const ANGLE_LABEL = {
  "RA": "Croix de l'angle droit",
  "JX": "Croix de la juxtaposition",
  "LA": "Croix de l'angle gauche"
};

export function angleDeProfil(profil){
  return ANGLE_BY_PROFILE[profil] || null;
}

// sun/earth/dSun/dEarth : portes du Soleil et de la Terre, naissance et design.
export function croixDe(sun, earth, dSun, dEarth, profil){
  const angle = angleDeProfil(profil);
  const quartet = [sun, earth, dSun, dEarth].sort((a,b)=>a-b).join(',');
  let theme = null;
  if (angle === 'RA') theme = CROIX_RA[quartet] || null;
  else if (angle === 'LA') theme = CROIX_LA[[sun, earth].sort((a,b)=>a-b).join(',')] || null;
  else if (angle === 'JX') theme = CROIX_JX[sun] || null;
  return {
    angle,
    angleLabel: angle ? ANGLE_LABEL[angle] : null,
    theme,
    nom: angle && theme ? ANGLE_LABEL[angle] + ' ' + theme : null,
    quartet: [sun, earth, dSun, dEarth].join('/'),
  };
}

export default {CROIX_RA, CROIX_LA, CROIX_JX, ANGLE_BY_PROFILE, ANGLE_LABEL, angleDeProfil, croixDe};
