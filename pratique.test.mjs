import { chart } from './chart.mjs';
import { repondre } from './assistant.mjs';
const d = chart({date:[1976,12,22], hourUTC:18.5});
const cas = [
 ["comment acheter ?","pratique"],["comment je peux commander ?","pratique"],["où acheter le guide ?","pratique"],["je veux acheter le manuel","pratique"],["comment payer ?","pratique"],["il y a un lien de paiement ?","pratique"],
 ["comment télécharger ma carte ?","pratique"],["où télécharger mon livret ?","pratique"],["je n'ai rien reçu","pratique"],["comment recevoir ma carte ?","pratique"],["comment télécharger le guide ?","pratique"],
 ["est-ce que tu peux calculer ma carte ?","pratique"],["comment calculer ma carte ?","pratique"],["tu peux me calculer ?","pratique"],["je veux ma carte","pratique"],["où faire ma carte ?","pratique"],
 ["ça sert à quoi ?","pratique"],["à quoi ça sert ?","pratique"],["ça m'apporte quoi ?","pratique"],["pourquoi faire ?","pratique"],["à quoi bon ?","pratique"],
 // garde-fous
 ["à quoi sert mon centre G ?","centre-g"],["à quoi sert l'autorité ?","autorite"],["comment ça marche ?","glossaire"],["c'est quoi le prix ?","prix"],["combien ça coûte ?","prix"],["qu'est-ce que le penta ?","penta"],["comment lire ma carte ?","lire"],["c'est quoi une porte ?","porte-def"],["tu peux m'aider ?","glossaire"],["comment télécharger un fichier sur mon téléphone","pratique"]
];
let ok=0, ko=0;
for (const [q,att] of cas){ const r=repondre(q,d); const id=r?r.id:'RIEN'; if(id===att) ok++; else {ko++; console.log('KO  attendu',att,'obtenu',id,'|',q);} }
console.log('OK',ok,'KO',ko,'/',cas.length);
let max=0; for (const [q] of cas){ const r=repondre(q,d); if(r&&r.id==='pratique'&&r.texte.length>max) max=r.texte.length; }
console.log('longueur max pratique', max);
for (const q of ["comment acheter ?","ça sert à quoi ?","comment télécharger ma carte ?"]) { const r=repondre(q,d); console.log('SANS CARTE', r?r.id:'RIEN', '|', q); }
