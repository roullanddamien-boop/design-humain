// lignes.mjs — les six lignes pour l'assistant du site.
// Les phrases viennent de la page publique profils.html (tableau « Les six lignes, en deux mots »).
export const LIGNES = {
  1: { nom: "Investigateur", texte: "Besoin d’une base solide avant d’agir : chercher, vérifier, construire." },
  2: { nom: "Ermite", texte: "Un talent naturel, et le besoin de solitude pour le retrouver." },
  3: { nom: "Martyr", texte: "Apprendre par essais et erreurs : ce qui a raté sert de matériau." },
  4: { nom: "Opportuniste", texte: "Le réseau : les occasions passent par les personnes qu’on connaît." },
  5: { nom: "Hérétique", texte: "Une solution pratique qu’on vient chercher chez soi." },
  6: { nom: "Modèle", texte: "Trois âges : expérimentation, détachement, transmission." }
};

const INTRO = "Le profil, c'est la façon dont tu apprends et dont tu avances : deux lignes, l'une consciente, l'autre inconsciente.";

export function repondreLigne(tc, c) {
  const q = tc;
  const m = q.match(/\blignes?\s*(?:n\s*[°o]\s*)?([1-6])\b/);
  if (m) {
    const n = +m[1], L = LIGNES[n];
    let s = "Ligne " + n + " — " + L.nom + " : " + L.texte;
    if (c && c.profil) {
      const p = String(c.profil).split('/');
      if (+p[0] === n) s += " C’est ta ligne consciente.";
      else if (+p[1] === n) s += " C’est ta ligne inconsciente.";
    } else s += " Calcule ta carte en haut de cette page pour connaître tes deux lignes.";
    return s;
  }
  if (/\bsix\s+lignes\b|\bc'est quoi\s+(?:une|cette|la)\s+ligne\b|\bqu'est-ce\s+qu'une\s+ligne\b|\bqu'est ce qu'une ligne\b/.test(q)) {
    let s = INTRO + " Les six lignes, en deux mots : " + [1,2,3,4,5,6].map(n => n + " · " + LIGNES[n].nom + " — " + LIGNES[n].texte).join(" ");
    if (c && c.profil) { const p = String(c.profil).split('/'); s += " Sur ta carte, profil " + c.profil + " : ligne " + p[0] + " (" + (LIGNES[+p[0]] ? LIGNES[+p[0]].nom : '') + ") consciente et ligne " + p[1] + " (" + (LIGNES[+p[1]] ? LIGNES[+p[1]].nom : '') + ") inconsciente."; }
    else s += " Calcule ta carte en haut de cette page pour connaître tes deux lignes.";
    return s;
  }
  return null;
}
