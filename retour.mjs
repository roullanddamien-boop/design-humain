// Retour solaire : l'instant où le Soleil revient exactement à sa position natale, et la carte de cet instant.
import { jd, positions, norm } from './engine.mjs';
import { chart } from './chart.mjs';

// Date calendaire (UTC) depuis un jour julien.
export function dateDeJd(j){
  const z = Math.floor(j + 0.5);
  const f = j + 0.5 - z;
  let a = z;
  if (z >= 2299161) {
    const alpha = Math.floor((z - 1867216.25) / 36524.25);
    a = z + 1 + alpha - Math.floor(alpha / 4);
  }
  const b = a + 1524;
  const c = Math.floor((b - 122.1) / 365.25);
  const d0 = Math.floor(365.25 * c);
  const e0 = Math.floor((b - d0) / 30.6001);
  const jourDec = b - d0 - Math.floor(30.6001 * e0) + f;
  const jour = Math.floor(jourDec);
  const totalMin = Math.round((jourDec - jour) * 1440);
  const h = Math.floor(totalMin / 60) % 24;
  const minutes = totalMin % 60;
  const mois = e0 < 14 ? e0 - 1 : e0 - 13;
  const annee = mois > 2 ? c - 4716 : c - 4715;
  return { annee, mois, jour, h, minutes, secondes: 0 };
}

// Instant du prochain retour du Soleil sur sa longitude natale, à partir du 1er janvier de l'année.
export function instantRetour(lonNatal, annee){
  const j0 = jd(annee, 1, 1, 0);
  // premier saut : la distance angulaire restante divisée par la vitesse moyenne du Soleil
  let j = j0 + norm(lonNatal - positions(j0).Sun) / 0.98564736;
  // puis affinage : on corrige par le plus court chemin, l'instant est déjà à moins d'un jour
  for (let i = 0; i < 8; i++) {
    const d = ((lonNatal - positions(j).Sun + 540) % 360) - 180;
    j += d / 0.98564736;
    if (Math.abs(d) < 1e-8) break;
  }
  return j;
}

// Carte complète du retour solaire, comparée à la carte natale.
export function retourSolaire(natal, annee){
  const lon = natal.personality.Sun.lon;
  const j = instantRetour(lon, annee);
  const d = dateDeJd(j);
  const c = chart({ date: [d.annee, d.mois, d.jour], hourUTC: d.h + d.minutes / 60, label: 'Retour solaire' });
  const canauxNat = natal.channels.map(x => x.join('-')).sort();
  const canauxRet = c.channels.map(x => x.join('-')).sort();
  return {
    jd: j, dateUTC: d,
    carte: c,
    ecartJours: j - natal.jdBirth,
    change: {
      type: c.type !== natal.type, autorite: c.autorite !== natal.autorite,
      profil: c.profil !== natal.profil, croix: c.cross !== natal.cross,
      centresGagnes: c.definedCentres.filter(x => !natal.definedCentres.includes(x)),
      centresPerdus: natal.definedCentres.filter(x => !c.definedCentres.includes(x)),
      canauxGagnes: canauxRet.filter(x => !canauxNat.includes(x)),
      canauxPerdus: canauxNat.filter(x => !canauxRet.includes(x))
    }
  };
}
