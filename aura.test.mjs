import { chart } from './chart.mjs';
import { repondre } from './assistant.mjs';
const damien = chart({date:[1976,12,22], hourUTC:18.5, label:'Damien'});
const claire = chart({date:[1990,4,12], hourUTC:8.75, label:'Claire'});
let ok=0, ko=0;
const attendu=(q,c,id)=>{const r=repondre(q,c); const got=r?r.id:'NULL'; if(got===id){ok++;} else {ko++; console.log('KO',JSON.stringify(q),'attendu',id,'obtenu',got,r?('| '+r.texte.slice(0,70)):'');}};
for (const q of ["c'est quoi l'aura ?","l'aura en design humain","qu'est-ce que l'aura","mon aura","c'est quoi mon aura ?","l'aura d'un projecteur","l'aura du générateur","comment fonctionne l'aura ?","à quoi sert l'aura ?","aura"]) attendu(q,damien,'aura');
attendu("c'est quoi mon aura ?",claire,'aura');
attendu("c'est quoi l'aura ?",null,'aura');
// Garde-fous : « aura » au futur du verbe avoir
for (const q of ["il aura bientôt sa carte","elle aura raison","quand il aura fini son guide","combien il aura de clients dans six mois","tu auras ma réponse demain"]) { const r=repondre(q,damien); if(r && r.id==='aura'){ko++;console.log('KO garde-fou',JSON.stringify(q));} else ok++; }
// Contenu personnalisé
const rd=repondre("c'est quoi l'aura ?",damien);
const rc=repondre("c'est quoi l'aura ?",claire);
console.log('LONGUEUR', rd.texte.length);
console.log('DAMIEN', rd.texte);
console.log('CLAIRE', rc.texte.slice(-140));
// Subconscient
attendu("c'est quoi le subconscient ?",damien,'personnalite');
attendu("c'est quoi le subconscient ?",claire,'personnalite');
attendu("le subconscient en design humain",damien,'personnalite');
console.log('TOTAL OK',ok,'KO',ko);
