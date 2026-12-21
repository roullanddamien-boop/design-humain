import { chart } from './chart.mjs';
import { repondre } from './assistant.mjs';
const d = chart({date:[1976,12,22], hourUTC:18.5, label:'Damien'});
const ok = ["est-ce que c'est scientifique ?","le design humain est-il scientifique ?","le design humain est-il reconnu ?","est-ce que ça a été prouvé ?","est-ce qu'il y a des études ?","c'est une science le design humain ?","est-ce que c'est fiable ?","le design humain est-il validé ?"];
let n=0;
for (const q of ok){ const r=repondre(q,d); console.log((r?r.id:'RIEN'), '|', q); if (r && r.id==='science') n++; }
console.log('science', n, '/', ok.length);
const non = ["est-ce que c'est scientifique de soigner ?","mon médecin m'a prescrit un traitement","le vaccin est-il prouvé ?","est-ce que mon entreprise est reconnue ?","une preuve d'achat"];
for (const q of non){ const r=repondre(q,d); console.log('garde', (r?r.id:'RIEN'), '|', q); }
