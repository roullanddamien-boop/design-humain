import { chart } from './chart.mjs';
import { repondre } from './assistant.mjs';
const d = chart({date:[1976,12,22], hourUTC:18.5, label:'Damien'});
const cl = chart({date:[1990,4,12], hourUTC:8.75, label:'Claire'});
let ok = 0, ko = 0;
const attendu = (q, id, extra) => { const r = repondre(q, d); const bon = !!r && r.id === id && (!extra || extra(r.texte)); console.log((bon ? 'OK  ' : 'MISS') + ' ' + q + ' -> ' + (r ? r.id : 'NULL')); bon ? ok++ : ko++; };
attendu("c'est quoi le mandala ?", 'glossaire');
attendu("le mandala en design humain", 'glossaire');
attendu("le mandala", 'glossaire');
attendu("c'est quoi le noeud lunaire ?", 'glossaire');
attendu("c'est quoi les noeuds lunaires ?", 'glossaire');
attendu("les noeuds lunaires", 'glossaire');
attendu("qui es-tu ?", 'glossaire');
attendu("que peux-tu faire ?", 'glossaire');
attendu("comment tu marches ?", 'glossaire');
attendu("combien de portes ai-je activées ?", 'glossaire', t => t.includes('19'));
attendu("combien de canaux j'ai ?", 'glossaire', t => t.includes('canaux complets'));
attendu("combien de centres ai-je définis ?", 'glossaire');
attendu("combien de centres dans ma carte ?", 'glossaire');
attendu("c'est quoi le corps graphique ?", 'bodygraph');
attendu("le bodygraph", 'bodygraph');
// Les routes existantes ne bougent pas.
attendu("le noeud nord", 'planete');
attendu("le noeud sud", 'planete');
attendu("c'est quoi la roue des portes ?", 'porte-def');
attendu("c'est quoi un circuit ?", 'circuit');
attendu("c'est quoi une porte ?", 'porte-def');
attendu("quel est mon type ?", 'type');
attendu("combien de portes y a-t-il ?", 'nombre');
attendu("combien de canaux y a-t-il ?", 'nombre');
console.log('--- garde-fous ---');
for (const q of ["la roue de secours de ma voiture", "mon noeud de cravate", "le noeud du probleme", "roue de velo", "mon corps graphique de danse", "combien de portes dans ma maison", "le mandala de mon tapis", "une roue de la fortune"]) {
  const r = repondre(q, d); console.log((r ? r.id : 'NULL') + ' | ' + q);
}
console.log('SANS CARTE:', repondre("combien de portes ai-je activées ?", null).texte.slice(-130));
console.log('CLAIRE portes:', repondre("combien de portes ai-je activées ?", cl).texte.slice(0,90));
console.log('CLAIRE canaux:', repondre("combien de canaux ai-je ?", cl).texte.slice(0,90));
console.log('TOTAL OK', ok, 'KO', ko);
