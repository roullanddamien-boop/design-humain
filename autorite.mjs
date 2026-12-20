// autorite.mjs — l'autorité en design humain (notion générale), pour l'assistant du site.
// Faits : les sept autorités (autorites.mjs) ; chacune dit où et comment la décision se prend.
import { AUTORITES } from './autorites.mjs';

const QUOI = "L'autorité, en design humain, c'est l'endroit de ton corps où se prend la décision : elle ne dit pas quoi choisir, elle dit comment tu peux savoir. Elle se lit sur ta carte, pas sur ton caractère. Sept cas : la sacrale, dans l'instant et dans le ventre ; l'émotionnelle, sur une vague qui peut durer des jours ; la splénique, dans l'instinct et le premier mouvement ; l'ego, dans la volonté et ce que tu peux vraiment tenir ; l'auto-projetée, en parlant à voix haute pour t'entendre ; l'environnementale, par le lieu et les personnes qui font miroir ; la lunaire, sur un cycle d'environ 28 jours.";

const sans = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

export function repondreAutoriteGenerale(c) {
  let s = QUOI;
  if (c && c.autorite) {
    const cle = Object.keys(AUTORITES).find(k => sans(AUTORITES[k].nom).includes(sans(c.autorite)) || sans(k) === sans(c.autorite));
    if (cle) {
      const x = AUTORITES[cle];
      s += ' Sur ta carte : ' + x.nom + ' — ' + x.temps + ' ' + x.comment + ' La question à te poser : ' + x.question;
    } else s += ' Sur ta carte : ton autorité est ' + c.autorite + '.';
  } else s += ' Calcule ta carte en haut de cette page pour connaître la tienne.';
  return s;
}
