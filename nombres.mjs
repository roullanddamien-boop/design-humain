// nombres.mjs — combien de types, de centres, de canaux… pour l'assistant du site.
// Chiffres du site : cinq types, neuf centres, 36 canaux, 64 portes à six lignes, sept autorités, douze profils, six variables.
export function repondreNombre(tc) {
  const q = tc;
  if (!/\bcombien\b|\bquel(?:le)?\s+(?:est\s+)?le\s+nombre\b|\bnombre\s+de\b/.test(q)) return null;
  const a = /\btypes?\b/.test(q) ? "Il y a cinq types : Générateur, Générateur Manifesteur, Manifesteur, Projecteur et Réflecteur. Chacun a sa stratégie et sa signature." : null;
  const b = /\bcentres?\b/.test(q) ? "Il y a neuf centres : la tête, l'ajna, la gorge, le G, le cœur, le plexus solaire, le sacré, la rate et la racine." : null;
  const c = /\bcan(?:al|aux)\b/.test(q) ? "Il y a trente-six canaux : chacun relie deux centres par deux portes complémentaires." : null;
  const d = /\bportes?\b/.test(q) ? "Il y a soixante-quatre portes. Chacune comporte six lignes : ce qui fait 384 lignes en tout." : null;
  const e = /\blignes?\b/.test(q) ? "Chaque porte comporte six lignes, et il y a soixante-quatre portes : 384 lignes en tout. Ton profil, ce sont deux de ces lignes, l'une consciente, l'autre inconsciente." : null;
  const f = /\bprofils?\b/.test(q) ? "Il y a douze profils : 1/3, 1/4, 2/4, 2/5, 3/5, 3/6, 4/6, 4/1, 5/1, 5/2, 6/2 et 6/3." : null;
  const g = /\bautorites?\b/.test(q) ? "Il y a sept autorités : sacrale, émotionnelle, splénique, de l'ego, auto-projetée, de l'environnement et lunaire." : null;
  const h = /\bvariables?\b/.test(q) ? "Il y a six variables : la détermination, la cognition, l'environnement, la perspective, la motivation et le sens." : null;
  const t = [a, b, c, d, e, f, g, h].filter(Boolean);
  if (!t.length) return null;
  return t.join(' ');
}
