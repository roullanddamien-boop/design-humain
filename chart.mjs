import { jd, positions, gateLine, lilithLon, chironLon } from './engine.mjs';
import {CENTRES, PALETTE, svgBodygraph} from './bodygraph.mjs';
import {croixDe} from './croix.mjs';


const DET_C=[null,'Appétit','Goût','Soif','Toucher','Son','Lumière'];
const DET_V={1:['Consécutif','Alternatif'],2:['Ouvert','Fermé'],3:['Chaud','Froid'],4:['Calme','Nerveux'],5:['Haut','Bas'],6:['Directe','Indirecte']};
const ENV=[null,'Grottes','Marchés','Cuisines','Montagnes','Vallées','Rivages'];
const PER=[null,'Survie','Possibilité','Pouvoir','Vouloir','Probabilité','Personnel'];
const MOT=[null,'Peur','Espoir','Désir','Besoin','Culpabilité','Innocence'];
const COG=[null,'Odorat','Goût','Vision extérieure','Vision intérieure','Sentiments','Toucher'];
const SENS=[null,'Sécurité','Incertitude','Action','Méditation','Jugement','Acceptation'];
const PLANETS=['Sun','Earth','Node','SouthNode','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];
export const PNOM={Sun:'Soleil',Earth:'Terre',Node:'Nœud Nord',SouthNode:'Nœud Sud',Moon:'Lune',Mercury:'Mercure',Venus:'Vénus',Mars:'Mars',Jupiter:'Jupiter',Saturn:'Saturne',Uranus:'Uranus',Neptune:'Neptune',Pluto:'Pluton'};
const CNOM={head:'Tête',ajna:'Ajna',throat:'Gorge',g:'G',heart:'Cœur',spleen:'Rate',sacral:'Sacré',sp:'Plexus solaire',root:'Racine'};
const CH=[[1,8],[2,14],[3,60],[4,63],[5,15],[6,59],[7,31],[9,52],[10,20],[10,34],[10,57],[11,56],[12,22],[13,33],[16,48],[17,62],[18,58],[19,49],[20,34],[20,57],[21,45],[23,43],[24,61],[25,51],[26,44],[27,50],[28,38],[29,46],[30,41],[32,54],[34,57],[35,36],[37,40],[39,55],[42,53],[47,64]];
const ORDER_C=['head','ajna','throat','g','heart','spleen','sacral','sp','root'];

export function chart({date, hourUTC, label}){
  const jdB=jd(date[0],date[1],date[2],hourUTC);
  const pB=positions(jdB);
  let jdD=jdB-88;
  for(let i=0;i<80;i++){ const p=positions(jdD); const diff=((pB.Sun-88-p.Sun)%360+540)%360-180; jdD+=diff/0.9856; if(Math.abs(diff)<1e-7) break; }
  const pD=positions(jdD);
  const P={},D={};
  for(const pl of PLANETS){ P[pl]=gateLine(pB[pl]); D[pl]=gateLine(pD[pl]); }
  const act=[...new Set([...PLANETS.map(p=>P[p].gate),...PLANETS.map(p=>D[p].gate)])];
  const set=new Set(act);
  const channels=CH.filter(([a,b])=>set.has(a)&&set.has(b));
  const gateCentre={}; for(const [k,cen] of Object.entries(CENTRES)) for(const g of cen.gates) gateCentre[g]=k;
  const adj={}; for(const [a,b] of channels){ const ca=gateCentre[a], cb=gateCentre[b]; (adj[ca]=adj[ca]||[]).push(cb); (adj[cb]=adj[cb]||[]).push(ca); }
  const definedCentres=Object.keys(adj).sort((a,b)=>ORDER_C.indexOf(a)-ORDER_C.indexOf(b));
  const seen=new Set(); let groups=0;
  for(const c of definedCentres){ if(seen.has(c)) continue; groups++; const q=[c]; seen.add(c);
    while(q.length){ const x=q.pop(); for(const y of (adj[x]||[])) if(!seen.has(y)){seen.add(y);q.push(y);} } }
  const defLabel=definedCentres.length===0?'Aucune définition':groups<=1?'Définition simple':groups===2?'Définition double':groups===3?'Définition triple':'Définition quadruple';
  const has=k=>definedCentres.includes(k);
  const reach=(from,to)=>{ if(!has(from)) return false; const q=[from], s2=new Set([from]);
    while(q.length){ const x=q.pop(); if(x===to) return true; for(const y of (adj[x]||[])) if(!s2.has(y)){s2.add(y);q.push(y);} } return false; };
  const motorToThroat=['sacral','root','sp','heart'].some(m=>reach(m,'throat'));
  let type, strategie, autorite, thNonSoi;
  if(definedCentres.length===0){ type='Réflecteur'; strategie='Attendre un cycle lunaire'; autorite='Lunaire'; thNonSoi='Déception'; }
  else if(has('sacral')&&motorToThroat){ type='Générateur Manifesteur'; strategie='Répondre puis informer'; }
  else if(has('sacral')){ type='Générateur'; strategie='Répondre'; }
  else if(motorToThroat){ type='Manifesteur'; strategie='Informer'; }
  else { type='Projecteur'; strategie="Attendre l'invitation"; }
  if(!autorite){
    if(has('sp')) autorite='Émotionnelle';
    else if(has('sacral')) autorite='Sacrale';
    else if(has('spleen')) autorite='Splénique';
    else if(has('heart')&&has('g')) autorite='Ego';
    else if(has('g')) autorite='Auto-projetée';
    else autorite='Mentale';
  }
  if(!thNonSoi) thNonSoi=type.indexOf('Générateur')===0?'Frustration':type==='Manifesteur'?'Colère':'Amertume';
  const profil=P.Sun.line+'/'+D.Sun.line;
  const cx=croixDe(P.Sun.gate,P.Earth.gate,D.Sun.gate,D.Earth.gate,profil);
  const ang=cx.angleLabel, crossName=cx.theme;
  const cross=ang+(crossName?' '+crossName:'')+' · '+P.Sun.gate+'/'+P.Earth.gate+' | '+D.Sun.gate+'/'+D.Earth.gate;
  const vl=(t)=>t<=3?'gauche':'droite';
  const vars={determination:DET_C[D.Sun.color]+' · '+DET_V[D.Sun.color][D.Sun.tone<=3?0:1],
    cognition:COG[D.Sun.tone], environnement:ENV[D.Node.color]+' · '+vl(D.Node.tone),
    perspective:PER[P.Node.color]+' · '+vl(P.Node.tone),
    motivation:MOT[P.Sun.color]+' · '+vl(P.Sun.tone), sens:SENS[P.Sun.tone]};
  const lilith={personnalite:gateLine(lilithLon(jdB)),design:gateLine(lilithLon(jdD))};
  const chiron={personnalite:gateLine(chironLon(jdB)),design:gateLine(chironLon(jdD))};
  return {label,jdBirth:jdB,jdDesign:jdD,lilith,chiron,personality:P,design:D,activatedGates:act,channels,definedCentres,
    type,strategie,autorite,thNonSoi,profil,definition:defLabel,groups,cross,ang,crossName,vars,
    colorTone:{designSun:[D.Sun.color,D.Sun.tone],designNode:[D.Node.color,D.Node.tone],persSun:[P.Sun.color,P.Sun.tone],persNode:[P.Node.color,P.Node.tone]}};
}

export function svgCard(c,opt={}){
  const W=1000,H=1420;
  const ink='#23252d', soft='#8a8d97', orange='#ED7D31', cream='#FBF6EE';
  const L=[];
  const T=(x,y,txt,st)=>{ st=st||{}; const s=st.s||14,f=st.f||'normal',col=st.c||ink,a=(st.a===undefined?1:st.a),ls=st.ls||0,an=st.anchor||'start';
    L.push(`<text x="${x}" y="${y}" font-family="DejaVu Sans, sans-serif" font-size="${s}" font-weight="${f}" fill="${col}" opacity="${a}" letter-spacing="${ls}" text-anchor="${an}">${txt}</text>`); };
  L.push(`<defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0%" stop-color="#F6E7D2"/>
      <stop offset="45%" stop-color="#FBF3E6"/>
      <stop offset="100%" stop-color="#EFE2CC"/>
    </linearGradient>
    <linearGradient id="halo" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#F7EEDF" stop-opacity="0.35"/>
    </linearGradient>
  </defs>`);
  L.push(`<rect width="${W}" height="${H}" fill="url(#bg)"/>`);
  L.push(`<rect x="34" y="40" width="932" height="1348" rx="22" fill="#DCC9AA" opacity="0.35"/>`);
  L.push(`<rect x="28" y="28" width="944" height="1348" rx="22" fill="#FFFDF9"/>`);
  L.push(`<rect x="28" y="28" width="944" height="9" rx="4" fill="${orange}"/>`);
  T(72,112,'MOTEUR TWIN · CARTE DESIGN HUMAIN',{s:10.5,c:orange,ls:2.6,f:'bold'});
  T(72,158,c.label,{s:42,f:'bold'});
  T(72,188,opt.sub||'',{s:14.5,c:soft,ls:0.3});
  L.push(`<line x1="72" y1="212" x2="928" y2="212" stroke="#EFE7DA" stroke-width="1.5"/>`);
  // panneau du graphique
  L.push(`<rect x="126" y="238" width="410" height="820" rx="18" fill="${cream}" stroke="#F1E7D7" stroke-width="1.5"/>`);
  L.push(`<circle cx="331" cy="640" r="268" fill="url(#halo)"/>`);
  L.push(`<g transform="translate(-188,198) scale(1.15)">${svgBodygraph(c)}</g>`);
  // colonne droite
  const RX=596; let y=258;
  const fact=(lab,val,sz)=>{ T(RX,y,lab,{s:9.5,c:orange,ls:2,f:'bold'}); T(RX,y+23,val,{s:sz||16.5}); y+=54; };
  fact('TYPE',c.type);
  fact('AUTORITÉ',c.autorite+' · '+c.strategie,15.5);
  fact('PROFIL',c.profil);
  fact('DÉFINITION',c.definition);
  T(RX,y,"CROIX D'INCARNATION",{s:9.5,c:orange,ls:2,f:'bold'});
  const cw=c.cross.split(' · ')[0], cg=c.cross.split(' · ')[1], iDu=cw.indexOf(' du ');
  if(iDu>0){ T(RX,y+23,cw.slice(0,iDu),{s:15}); T(RX,y+44,'du '+cw.slice(iDu+4),{s:15}); T(RX,y+66,cg,{s:12.5,c:soft}); y+=96; }
  else { T(RX,y+23,cw,{s:15}); T(RX,y+45,cg,{s:12.5,c:soft}); y+=76; }
  L.push(`<line x1="${RX}" y1="${y}" x2="928" y2="${y}" stroke="#EFE7DA" stroke-width="1.2"/>`); y+=30;
  T(RX,y,'VARIABLES',{s:9.5,c:orange,ls:2,f:'bold'}); y+=20;
  const vr=[['Détermination',c.vars.determination],['Cognition',c.vars.cognition],['Environnement',c.vars.environnement],['Perspective',c.vars.perspective],['Motivation',c.vars.motivation],['Sens',c.vars.sens]];
  for(const [k,v] of vr){
    L.push(`<rect x="${RX}" y="${y-13}" width="332" height="24" rx="12" fill="#F8F1E6"/>`);
    T(RX+14,y+3.5,k,{s:11,c:soft});
    T(RX+132,y+3.5,v,{s:12.5});
    y+=28;
  }
  y+=14;
  L.push(`<line x1="${RX}" y1="${y}" x2="928" y2="${y}" stroke="#EFE7DA" stroke-width="1.2"/>`); y+=30;
  T(RX,y,'CANAUX',{s:9.5,c:orange,ls:2,f:'bold'});
  T(RX,y+26,c.channels.map(p=>p[0]+'-'+p[1]).join('   '),{s:17,f:'bold'});
  y+=58;
  T(RX,y,'CENTRES DÉFINIS',{s:9.5,c:orange,ls:2,f:'bold'}); y+=22;
  let lx=RX;
  for(const cen of c.definedCentres){
    const w=CNOM[cen].length*7.2+26;
    L.push(`<rect x="${lx}" y="${y-11}" width="${w}" height="20" rx="10" fill="${PALETTE[cen].fill}" opacity="0.18"/>`);
    T(lx+13,y+3,CNOM[cen],{s:11.5});
    lx+=w+8; if(lx>870){ lx=RX; y+=26; }
  }
  // activations
  let ty=1136;
  L.push(`<line x1="72" y1="${ty-40}" x2="928" y2="${ty-40}" stroke="#EFE7DA" stroke-width="1.5"/>`);
  T(72,ty,'ACTIVATIONS',{s:9.5,c:orange,ls:2,f:'bold'});
  T(300,ty,'PERSONNALITÉ',{s:9.5,c:soft,ls:1.6,f:'bold'});
  T(430,ty,'DESIGN',{s:9.5,c:soft,ls:1.6,f:'bold'});
  T(690,ty,'PERSONNALITÉ',{s:9.5,c:soft,ls:1.6,f:'bold'});
  T(800,ty,'DESIGN',{s:9.5,c:soft,ls:1.6,f:'bold'});
  const h1=PLANETS.slice(0,7), h2=PLANETS.slice(7);
  h1.forEach((p,i)=>{ const yy=ty+32+i*25;
    T(72,yy,PNOM[p],{s:13,c:'#4a4d57'});
    T(300,yy,c.personality[p].gate+'.'+c.personality[p].line,{s:13.5,f:'bold'});
    T(430,yy,c.design[p].gate+'.'+c.design[p].line,{s:13.5,f:'bold'}); });
  h2.forEach((p,i)=>{ const yy=ty+32+i*25;
    T(600,yy,PNOM[p],{s:13,c:'#4a4d57'});
    T(690,yy,c.personality[p].gate+'.'+c.personality[p].line,{s:13.5,f:'bold'});
    T(800,yy,c.design[p].gate+'.'+c.design[p].line,{s:13.5,f:'bold'}); });
  T(72,1352,'Roue des 64 portes · éphémérides JPL/Standish · 26 activations validées sur le schéma de référence',{s:10,c:soft,a:0.85});
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${L.join('\n')}</svg>`;
}

