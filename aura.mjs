// aura.mjs — l'aura pour l'assistant du site : le champ que chaque type dégage, et ce que donne celle du visiteur.
// Quatre qualités d'aura, une par type (Manifesteur : fermée ; Générateur et Générateur Manifesteur : ouverte et enveloppante ; Projecteur : focalisée ; Réflecteur : échantillonnante).

const AURAS = {
  'Manifesteur': "fermée : on te sent à part, et les autres attendent ton signal pour t'approcher",
  'Générateur': "ouverte et enveloppante : les gens se sentent bien près de toi, et c'est elle qui attire les demandes",
  'Générateur Manifesteur': "ouverte et enveloppante : les gens se sentent bien près de toi, et c'est elle qui attire les demandes",
  'Projecteur': "focalisée et absorbante : tu lis l'autre plus qu'il ne te lit, et ce regard demande à être reconnu",
  'Réflecteur': "échantillonnante : tu prends la température d'une pièce d'un regard, et tu la reflètes"
};

export const AURA = "L'aura, en design humain, c'est ce que ton corps dégage sans rien faire : ce que les autres perçoivent de toi avant que tu aies dit un mot. Chaque type a la sienne. Le Manifesteur a une aura fermée, qui impose une distance. Le Générateur une aura ouverte et enveloppante, qui met les autres à l'aise. Le Projecteur une aura focalisée, qui lit l'autre plus qu'elle n'est lue. Le Réflecteur une aura qui échantillonne : il prend la température de la pièce et la renvoie. D'où la règle : laisse ton aura faire le travail, elle attire ou elle écarte sans que tu aies besoin de convaincre.";

export function repondreAura(tc, c) {
  const q = tc;
  if (!/\baura\b/.test(q)) return null;
  if (/\b(?:il|elle|on|ca|qui|celui|chacun|tout)\s+aura\b/.test(q)) return null;
  let s = AURA;
  if (c && c.type && AURAS[c.type]) s += ' Sur ta carte : ' + c.type + ', ton aura est ' + AURAS[c.type] + '.';
  else s += " Calcule ta carte en haut de cette page pour connaître ton type, et donc ton aura.";
  return s;
}
