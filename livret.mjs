// livret.mjs — livret de quatre pages, construit dans le navigateur, imprimable en A4.
// Toutes les phrases sont écrites à la main : rien n'est généré par un modèle.
import { svgCard } from './chart.mjs';

const TYPES = {
 'Générateur':['Répondre','la satisfaction','la frustration',"Tu es fait pour répondre, pas pour initier. Ton énergie se met en route quand quelque chose te répond, jamais sur commande."],
 'Générateur Manifesteur':['Répondre puis informer','la satisfaction','la frustration',"Tu es un moteur avec une sortie directe. La réponse vient d'abord, l'information ensuite : c'est elle qui évite les résistances."],
 'Projecteur':["Attendre l'invitation",'le succès',"l'amertume","Tu es fait pour guider, pas pour pousser. Ton énergie est précieuse et limitée : elle donne le meilleur quand elle est reconnue et invitée."],
 'Manifesteur':['Informer','la paix','la colère',"Tu es fait pour agir, sans attendre. Ce qui change tout, ce n'est pas la permission, c'est l'information donnée avant d'agir."],
 'Réflecteur':['Attendre un cycle lunaire','la surprise','la déception',"Tu reflètes ce qui t'entoure. Tes décisions ont besoin de temps, et ce temps est ta force, pas ton défaut."]
};
const AUT = {
 'Sacrale':"La réponse est physique et immédiate : le ventre s'ouvre ou se serre, en deux secondes. On pose une question fermée, on écoute, on ne justifie pas.",
 'Émotionnelle':"L'émotion monte et redescend comme une vague. On ne décide ni au sommet ni au creux : on attend que la vague soit passée.",
 'Splénique':"Le signal est bref et ne se répète pas. S'il faut y réfléchir, c'est déjà non.",
 'Ego':"La décision se prend dans la volonté : est-ce que j'en veux le résultat, pour moi ?",
 'Auto-projetée':"La direction se clarifie en parlant. On s'écoute parler, sans chercher à convaincre.",
 'Mentale':"Aucune autorité intérieure : on décide en parlant à plusieurs, hors influence, et on laisse le temps faire son travail.",
 'Lunaire':"On traverse un cycle complet avant de trancher. On note, on ne décide pas."
};
const PROF = {
 '1':"Chercher et fonder : tu as besoin de bases solides avant d'agir.",
 '2':"Répondre à l'appel : ton talent est naturel, tu ne le vois pas toi-même.",
 '3':"Essayer et apprendre : tu ne comprends qu'en testant, et l'erreur est ta méthode.",
 '4':"Transmettre par le lien : ton réseau proche est ton premier canal.",
 '5':"Être perçu comme la solution : on projette sur toi, à toi de clarifier ce que tu offres.",
 '6':"Observer puis devenir l'exemple : trois phases dans une vie."
};
const CNOM = { head:"Tête", ajna:"Ajna", throat:"Gorge", g:"G", heart:"Cœur", spleen:"Rate", sacral:"Sacré", sp:"Plexus solaire", root:"Racine" };
const CEN = {
 head:["Des idées qui reviennent, une source stable.","La confusion, quand on te demande une idée sur commande."],
 ajna:["Une façon de penser fixe et fiable.","Tu penses avec les idées des autres, et tu doutes."],
 throat:["La parole et l'action disponibles.","Tu parles pour exister, ou tu te tais."],
 g:["Une direction stable, même quand elle déplaît.","Tu cherches ta place et ton sens dans les autres."],
 heart:["Une volonté par vagues, et des promesses tenues.","Le besoin de prouver ta valeur."],
 spleen:["Une intuition stable, qui parle une fois.","La peur de ne pas tenir."],
 sacral:["Une énergie constante, pour ce qui te répond.","Tu ne sais pas quand t'arrêter."],
 sp:["Une vague émotionnelle : tu décides sur un cycle.","Tu absorbes les émotions, et tu évites la vérité."],
 root:["Une pression constante, qui te fait avancer.","Tu subis la pression des autres."]
};

const esc = s => String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

const CSS = `
@page{size:A4 portrait;margin:0}
*{box-sizing:border-box}
body{margin:0;background:#e9e5da;font-family:'Plus Jakarta Sans','DejaVu Sans',Arial,sans-serif;color:#2B2B33}
.page{width:210mm;height:297mm;background:#FDF9F2;padding:18mm 20mm;position:relative;overflow:hidden;page-break-after:always;display:flex;flex-direction:column}
.page:last-child{page-break-after:auto}
.cover{background:#16295C;color:#FDF9F2}
.k{font-size:8.5pt;letter-spacing:2.2pt;text-transform:uppercase;color:#A8831B;font-weight:600}
.cover .k{color:#D8B65A}
h1{font-family:Georgia,'Liberation Serif',serif;font-size:26pt;line-height:1.15;margin:2mm 0 0;color:#1D3D91}
.cover h1{color:#FDF9F2;font-size:32pt}
.name{font-size:16pt;color:#C6C3BA;margin-top:2mm}
.rule{height:.6pt;background:#D9C58F;margin:6mm 0}
.stat{display:flex;gap:4mm;font-size:9.5pt;margin:2.5mm 0}
.stat b{min-width:42mm;font-size:10pt;color:#2B2B33}
.stat span{color:#7A7D86;min-width:42mm}
.box{background:#F3E7D3;border-radius:8mm;padding:6mm;margin:5mm 0;font-size:9.5pt}
.box em{font-family:Georgia,serif;font-size:12pt;display:block;margin-top:2mm}
p{font-size:10.5pt;line-height:1.5;margin:0 0 3.5mm}
ul{margin:0 0 3mm;padding-left:5mm;font-size:10pt;line-height:1.6}
.foot{position:absolute;bottom:10mm;left:20mm;font-size:8pt;color:#8A8D97}
.cardwrap{margin:auto 0;display:flex;justify-content:center}
.cardwrap svg{width:150mm;height:auto;background:#fff;border-radius:8mm;padding:4mm}
.vars{display:grid;grid-template-columns:1fr 1fr;gap:3mm;margin:3mm 0}
.var{border:.5pt solid #D9C58F;border-radius:4mm;padding:3mm}
.var b{display:block;font-size:8pt;letter-spacing:1.6pt;text-transform:uppercase;color:#A8831B;margin-bottom:1mm}
.var span{font-size:9.5pt}
.bar{position:fixed;top:12px;right:12px;z-index:9}
.bar button{font:inherit;font-size:13px;padding:9px 14px;border:0;border-radius:999px;background:#16295C;color:#FDF9F2;cursor:pointer}
@media print{.bar{display:none}}
.dis{font-size:8pt;color:#8A8D97;margin-top:auto;border-top:.5pt solid #D9C58F;padding-top:3mm}
.cen{display:grid;grid-template-columns:1fr;gap:2.6mm;margin:4mm 0 0}
.crow{border-bottom:.5pt solid #EADFC8;padding-bottom:2.2mm}
.crow b{font-family:Georgia,serif;font-size:11.5pt;color:#1D3D91;font-weight:400}
.crow .tag{font-size:7.5pt;letter-spacing:1.4pt;text-transform:uppercase;color:#A8831B;margin-left:2mm}
.crow p{font-size:9.5pt;margin:1mm 0 0;line-height:1.45}
`;

export function livretHTML(c, opt={}){
  const t = TYPES[c.type] || TYPES['Générateur'];
  const [l1,l2] = String(c.profil || '').split('/');
  const crossName = String(c.cross || '').split(' · ')[0];
  const crossGates = String(c.cross || '').split(' · ')[1] || '';
  const dc = (c.definedCentres || []).map(k => CNOM[k] || k);
  const ch = (c.channels || []).slice(0, 8);
  const v = c.vars || {};
  const svg = opt.svg || svgCard(c);
  const nom = c.label || opt.nom || '';
  const ORDRE = ['head','ajna','throat','g','heart','spleen','sacral','sp','root'];
  const setD = new Set(c.definedCentres || []);
  const nD = setD.size;
  const lignesC = ORDRE.map(k => `<div class="crow"><b>${CNOM[k]}</b><span class="tag">${setD.has(k) ? 'Défini' : 'Ouvert'}</span><p>${esc(setD.has(k) ? CEN[k][0] : CEN[k][1])}</p></div>`).join('');

  return `<!doctype html><html lang="fr"><head><meta charset="utf-8">
<title>Livret — ${esc(nom)}</title><style>${CSS}</style></head><body>
<div class="bar"><button type="button" onclick="window.print()">Imprimer ou enregistrer en PDF</button></div>

<section class="page cover">
  <div class="k">Design humain</div>
  <h1>Ce que dit ta carte</h1>
  <div class="name">${esc(nom)}</div>
  <div class="rule"></div>
  <p style="color:#E8E4DA">Ce livret ne prédit rien. Il décrit une façon de fonctionner, celle que ta carte calcule à partir de ta date, de ton heure et de ton lieu de naissance. Rien n'est inventé, rien n'est deviné.</p>
  <p style="color:#E8E4DA">Une seule règle de lecture : quand un paragraphe te décrit, ne cherche pas à t'améliorer. Regarde où tu fais déjà ça sans le savoir.</p>
  <div class="cardwrap">${svg}</div>
  <div class="foot" style="color:#A9AFC9">bodychart.club · livret offert</div>
</section>

<section class="page">
  <div class="k">Ton type</div>
  <h1>${esc(c.type)}</h1>
  <p>${esc(t[3])}</p>
  <div class="stat"><span>Ta stratégie</span><b>${esc(t[0])}</b></div>
  <div class="stat"><span>Quand tu la suis</span><b>${esc(t[1])}</b></div>
  <div class="stat"><span>Quand tu ne la suis pas</span><b>${esc(t[2])}</b></div>
  <div class="box">Concrètement, ça change une chose dans ta semaine : la façon dont tu dis oui. Un oui répond à quelque chose, il ne se décide pas.</div>
  <div class="rule"></div>
  <div class="k">Ta décision</div>
  <h1 style="font-size:22pt">Autorité ${esc(String(c.autorite||'').toLowerCase())}</h1>
  <p>${esc(AUT[c.autorite] || AUT['Sacrale'])}</p>
  <div class="box">Ta phrase, pour les fois où on te presse<em>« Je te réponds demain. »</em></div>
  <div class="foot">${esc(nom)} · page 2</div>
</section>

<section class="page">
  <div class="k">Tes neuf centres</div>
  <h1 style="font-size:22pt">Ce que tu portes, ce que tu prends</h1>
  <p>Chez toi, ${nD} ${nD > 1 ? "centres sont définis" : "centre est défini"} et ${9 - nD} ${9 - nD > 1 ? "sont ouverts" : "est ouvert"}. Les centres définis sont tes moteurs stables : ils fonctionnent toujours de la même façon. Les centres ouverts sont des capteurs : ils prennent l'ambiance des autres, et c'est souvent là que tu apprends.</p>
  <div class="cen">${lignesC}</div>
  <div class="foot">${esc(nom)} · page 3</div>
</section>

<section class="page">
  <div class="k">Ton profil</div>
  <h1>${esc(c.profil)}</h1>
  <p>Ligne ${esc(l1)} — ${esc(PROF[l1] || '')}</p>
  <p>Ligne ${esc(l2)} — ${esc(PROF[l2] || '')}</p>
  <div class="rule"></div>
  <div class="k">Ta croix</div>
  <p style="font-family:Georgia,serif;font-size:15pt;margin-bottom:1mm">${esc(crossName)}</p>
  <p style="font-size:9.5pt;color:#7A7D86">Portes ${esc(crossGates)}</p>
  <p>La croix n'est pas un but. C'est le chemin sur lequel tu avances quand tu ne forces pas.</p>
  <div class="rule"></div>
  <div class="k">Ton corps</div>
  <p>Centres définis : ${dc.length}. Centres ouverts : ${9 - dc.length}.</p>
  <p>Les centres définis sont tes moteurs stables : ${esc(dc.join(', ') || 'aucun')}. Les centres ouverts sont là où tu prends l'ambiance des autres : ce ne sont pas des défauts, ce sont des capteurs.</p>
  ${ch.length ? `<div class="k" style="margin-top:4mm">Tes canaux</div><ul>${ch.map(p => `<li>${p[0]}–${p[1]}</li>`).join('')}</ul>` : ''}
  <div class="foot">${esc(nom)} · page 4</div>
</section>

<section class="page">
  <div class="k">Ton environnement</div>
  <h1 style="font-size:22pt">Six réglages du corps</h1>
  <div class="vars">
    ${v.determination ? `<div class="var"><b>Détermination</b><span>${esc(v.determination)}</span></div>` : ''}
    ${v.environnement ? `<div class="var"><b>Environnement</b><span>${esc(v.environnement)}</span></div>` : ''}
    ${v.perspective ? `<div class="var"><b>Perspective</b><span>${esc(v.perspective)}</span></div>` : ''}
    ${v.motivation ? `<div class="var"><b>Motivation</b><span>${esc(v.motivation)}</span></div>` : ''}
    ${v.cognition ? `<div class="var"><b>Cognition</b><span>${esc(v.cognition)}</span></div>` : ''}
    ${v.sens ? `<div class="var"><b>Sens</b><span>${esc(v.sens)}</span></div>` : ''}
  </div>
  <div class="rule"></div>
  <div class="k">Et maintenant</div>
  <p>Une carte se lit en une heure, mais elle se vérifie en une semaine. Prends une décision en attente, pose-la à ton corps, et regarde ce qui se passe dans les deux secondes.</p>
  <p>Trois choses pour la semaine : dis non une fois sans te justifier ; change une chose dans ton lieu de travail ; note ce qui te frustre, sans l'expliquer.</p>
  <div class="dis">Ce document décrit un mode de fonctionnement. Il ne pose aucun diagnostic et ne remplace aucun avis médical. · bodychart.club</div>
</section>

</body></html>`;
}
