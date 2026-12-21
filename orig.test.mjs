import { chart } from './chart.mjs';
import { repondre } from './assistant.mjs';
const damien = chart({date:[1976,12,22], hourUTC:18.5, label:'Damien'});
const claire = chart({date:[1990,4,12], hourUTC:8.75, label:'Claire'});
let ok=0, ko=0;
const attendu=(q,c,id)=>{const r=repondre(q,c); const got=r?r.id:'NULL'; if(got===id){ok++;} else {ko++; console.log('KO',JSON.stringify(q),'attendu',id,'obtenu',got,r?('| '+r.texte.slice(0,70)):'');}};
// 1. Origine : doivent renvoyer 'origine'
const avec='origine';
for (const q of ["qui a inventé le design humain ?","Qui a inventé le design humain","d'où vient le design humain ?","ça vient d'où le design humain ?","c'est quoi l'origine du design humain ?","depuis quand existe le design humain ?","qui est Ra Uru Hu ?","c'est qui Ra Uru Hu","en quelle année est né le design humain ?","qui a créé le design humain ?","l'histoire du design humain","qui a fondé le design humain ?"]) attendu(q,damien,avec);
attendu("qui a inventé le human design ?",claire,avec);
attendu("qui a inventé le design humain ?",null,avec);
// 2. Témoins : ne doivent pas devenir 'origine'
for (const q of ["d'où vient mon énergie ?","l'origine de mon prénom","qui a inventé le téléphone","ça vient d'où ?","d'où vient le mot empathie ?","quelle année a été créé mon entreprise ?","le design humain, c'est quoi ?"]) { const r=repondre(q,damien); if(r && r.id==='origine'){ko++;console.log('KO garde-fou',JSON.stringify(q));} else ok++; }
// 3. Décision : « comment je décide ? »
attendu("comment je décide ?",damien,"decision");
attendu("comment je décide",claire,"decision");
// 4. Digestion
attendu("c'est quoi la digestion ?",damien,"variable-determination");
attendu("c'est quoi la digestion",claire,"variable-determination");
for (const q of ["j'ai des problèmes de digestion","la digestion difficile","mes brûlures d'estomac"]) { const r=repondre(q,damien); if(r && r.id==='variable-determination'){ko++;console.log('KO garde-fou digestion',JSON.stringify(q));} else ok++; }
// 5. Contenu
const r=repondre("qui a inventé le design humain ?",damien);
console.log('LONGUEUR', r.texte.length);
console.log('TEXTE', r.texte);
console.log('TOTAL OK',ok,'KO',ko);
