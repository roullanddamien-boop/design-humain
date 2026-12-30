// croixes.mjs — les croix d’incarnation pour l’assistant du site.
// Les phrases viennent de la page publique croix.html.
import { CROIX_RA, CROIX_LA, CROIX_JX } from './croix.mjs';

const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’]/g, "'").replace(/[^a-z0-9]+/g, ' ').trim();

export const ANGLES = {
  RA: {
    nom: "l'angle droit",
    de: "de l'angle droit",
    profils: "1/3 · 1/4 · 2/4 · 2/5 · 3/5 · 3/6 · 4/6",
    structure: "Quatre portes, deux canaux. Ce sont les croix les plus fréquentes, celles qui travaillent la personne toute sa vie.",
    donne: "Une direction personnelle et active : la vie ramène sans cesse la personne vers la même question, et le travail se fait en la traversant."
  },
  JX: {
    nom: "la juxtaposition",
    de: "de la juxtaposition",
    profils: "4/1",
    structure: "Une seule porte suffit à la nommer. Le profil 4/1 est le seul concerné : l'axe est fixe, et il se remarque de l'extérieur plus que de l'intérieur.",
    donne: "Un axe fixe, posé une fois pour toutes. La personne ne le choisit pas et ne le change pas : elle le porte, souvent sans le voir, et les autres le remarquent avant elle."
  },
  LA: {
    nom: "l'angle gauche",
    de: "de l'angle gauche",
    profils: "5/1 · 5/2 · 6/2 · 6/3",
    structure: "Deux portes par croix, et chacune sert deux portes. Ces croix ne travaillent pas pour la personne : elles la traversent.",
    donne: "Une direction transpersonnelle : ce qui se joue n’est pas d’abord pour soi. La vie de la personne sert de point de passage à quelque chose de plus grand qu’elle."
  }
};

const INDEX = [];
for (const [k, v] of Object.entries(CROIX_RA)) { const q = k.split(','); INDEX.push({ nom: "Croix " + v, angle: "RA", portes: q.slice(0,2).join(' · ') + ' | ' + q.slice(2).join(' · ') }); }
for (const [k, v] of Object.entries(CROIX_LA)) INDEX.push({ nom: "Croix " + v, angle: "LA", portes: k.split(',').join(' · ') });
for (const [k, v] of Object.entries(CROIX_JX)) INDEX.push({ nom: "Croix " + v, angle: "JX", portes: "porte " + k });
for (const e of INDEX) e.complet = norm(e.nom).replace(/ /g, '');

const minuscule = s => s.charAt(0).toLowerCase() + s.slice(1);

function fiche(e) {
  const A = ANGLES[e.angle];
  let s = "La " + minuscule(e.nom) + " est une croix " + A.de + " : ";
  if (e.angle === 'RA') s += "quatre portes, deux canaux — " + e.portes + ". Ce sont les croix les plus fréquentes, celles qui travaillent la personne toute sa vie. " + A.donne;
  else if (e.angle === 'JX') s += "une seule porte suffit à la nommer — " + e.portes + ". Le profil 4/1 est le seul concerné : l'axe est fixe, et il se remarque de l'extérieur plus que de l'intérieur. " + A.donne;
  else s += "deux portes par croix, et chacune sert deux portes — " + e.portes + ". Ces croix ne travaillent pas pour la personne : elles la traversent. " + A.donne;
  return s;
}

function phraseAngle(cle) {
  const A = ANGLES[cle];
  if (cle === 'RA') return "L'angle droit concerne les profils " + A.profils + ". Les 64 variantes nommées de l'angle droit : seize thèmes, chacun décliné en variantes selon l'orientation des portes. Quatre portes, deux canaux. Ce sont les croix les plus fréquentes, celles qui travaillent la personne toute sa vie. " + A.donne;
  if (cle === 'JX') return "La juxtaposition concerne le seul profil 4/1. Les 64 croix de la juxtaposition : une seule porte suffit à la nommer. Le profil 4/1 est le seul concerné : l'axe est fixe, et il se remarque de l'extérieur plus que de l'intérieur. " + A.donne;
  return "L'angle gauche concerne les profils " + A.profils + ". Les 64 variantes nommées de l'angle gauche : trente-deux thèmes, chacun décliné en variantes. Deux portes par croix, et chacune sert deux portes. Ces croix ne travaillent pas pour la personne : elles la traversent. " + A.donne;
}

const DEFINITION = "Une croix d'incarnation relie le Soleil, la Terre et les deux nœuds. Quatre portes, deux paires. Le Soleil et la Terre de la naissance donnent le thème conscient : ce que tu es en train de faire. Le Nœud Nord et le Nœud Sud du design donnent le champ, souvent inconscient : ce que la vie te met sur le chemin sans que tu l'aies demandé. L'angle ne dépend que du profil : c'est lui qui décide si la croix est de l'angle droit, de la juxtaposition ou de l'angle gauche. Deux personnes avec les mêmes quatre portes mais des profils différents ne vivent donc pas la même croix.";

export function repondreCroix(tc, c) {
  const q = norm(tc);
  const qc = q.replace(/ /g, '');
  let trouves = INDEX.filter(e => qc.includes(e.complet));
  if (trouves.length > 1) {
    const max = Math.max(...trouves.map(e => e.complet.length));
    const plusLongs = trouves.filter(e => e.complet.length === max);
    if (plusLongs.length < trouves.length) trouves = plusLongs;
  }
  const ditGauche = /\bangle\s+gauche\b/.test(q);
  const ditJuxta = /\bjuxtaposition\b/.test(q);
  if (trouves.length > 1 && (ditGauche || ditJuxta)) trouves = trouves.filter(e => ditGauche ? e.angle === 'LA' : e.angle === 'JX');
  if (trouves.length === 1) {
    const e = trouves[0];
    let s = fiche(e);
    const themeComplet = norm(e.nom.replace(/^Croix /, '')).replace(/ /g, '');
    if (c && c.cross && norm(c.cross).replace(/ /g, '').includes(themeComplet)) s += " C'est la tienne.";
    return s;
  }
  if (trouves.length > 1 && new Set(trouves.map(e => e.nom)).size === 1) {
    const memesAngles = new Set(trouves.map(e => e.angle)).size === 1;
    if (memesAngles) {
      const A = ANGLES[trouves[0].angle];
      return "« " + trouves[0].nom + " » désigne " + trouves.length + " croix différentes (" + A.nom + ") : " + trouves.map(e => e.portes).join(" ou ") + ". Précise les portes pour que je détaille celle que tu veux.";
    }
    let s = "« " + trouves[0].nom + " » désigne deux croix différentes : " + trouves.map(e => {
      const A = ANGLES[e.angle];
      const lab = e.angle === 'LA' ? "angle gauche" : e.angle === 'JX' ? "juxtaposition" : "angle droit";
      return "Côté " + lab + " (" + e.portes + ") — " + minuscule(A.donne);
    }).join(" ") + " Dis « angle gauche » ou « juxtaposition » pour que je détaille celle que tu veux.";
    return s;
  }
  if (/\bangle\s+droit\b/.test(q)) return phraseAngle('RA');
  if (ditJuxta) return phraseAngle('JX');
  if (ditGauche) return phraseAngle('LA');
  if (/\bcombien\b/.test(q) && /\bcroix\b/.test(q)) return "Soixante-quatre portes, trois angles : cela fait cent quatre-vingt-douze croix possibles. Seize thèmes d'angle droit (64 variantes), soixante-quatre croix de juxtaposition, trente-deux thèmes d'angle gauche (64 variantes).";
  const possessif = /\b(?:ma|mon|mes|ta|ton|tes|sa|son|ses)\b/.test(q);
  if (/\bcroix\b/.test(q) && !possessif && (/\b(?:une|cette)\s+croix\b/.test(q) || /\bcroix\s+d'incarnation\b/.test(q))) return DEFINITION;
  return null;
}
