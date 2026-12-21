// assistant.mjs — l'assistant de lecture du site.
// Chaque réponse est écrite à partir de la carte calculée : aucun modèle externe, rien d'inventé.
import { CNOM } from './composite.mjs';
import { ciel, surLaCarte, GATE_NAMES } from './transit.mjs';
import { retourSolaire } from './retour.mjs';
import { CANAUX_TXT } from './canaux-txt.mjs';
import { clesDe } from './cles.mjs';
import { PORTES_COURT } from './portes.mjs';
import { CENTRES } from './centres.mjs';
import { TYPES } from './types.mjs';
import { AUTORITES } from './autorites.mjs';
import { PROFILS } from './profils.mjs';
import { VARIABLES } from './variables.mjs';
import { repondreCroix } from './croixes.mjs';
import { repondreLigne } from './lignes.mjs';
import { repondreLien } from './liens.mjs';
import { repondreDeux } from './deux.mjs';
import { repondreCircuit } from './circuits.mjs';
import { repondreGlossaire } from './glossaire.mjs';
import { repondreOrigine } from './origine.mjs';
import { repondreAura } from './aura.mjs';
import { repondrePratique } from './pratique.mjs';
import { repondreSphere } from './spheres.mjs';
import { repondreEtat } from './etats.mjs';
import { repondreIntro } from './intro.mjs';
import { repondreNombre } from './nombres.mjs';
import { repondreLire } from './lire.mjs';
import { repondreSignature } from './signature.mjs';
import { repondreDefinition } from './definitions.mjs';
import { repondrePersonnalite } from './personnalite.mjs';
import { repondrePlanete } from './planetes.mjs';
import { repondreCouleur } from './couleurs.mjs';
import { repondreDessin } from './dessin.mjs';
import { repondrePorteDef } from './porte.mjs';
import { repondreStrategie } from './strategie.mjs';
import { repondreAutoriteGenerale } from './autorite.mjs';

const a = (c, k) => (c.definedCentres || []).includes(k);
const centre = k => CNOM[k] || k;
export const QUESTIONS = [
{ id:'epuisement', q:"Pourquoi je m'épuise ?", k:['epuis','fatigu','energie','vide','burn','creve'],
  a: c => "Tu es TYPE, et ton énergie ne se met pas en route sur commande : elle part quand quelque chose te répond vraiment.".replace('TYPE', c.type || 'ton type') + ((c.autorite === 'Sacrale' || c.autorite === 'Émotionnelle') ? " Quand tu démarres pour faire plaisir, pour prouver, ou parce qu'il faut, ton corps travaille sans carburant : c'est là que l'épuisement arrive, jamais sur le travail lui-même." : " Quand tu démarres par obligation plutôt que par élan, tu forces, et c'est la force qui fatigue.") + " Ton signal d'alerte n'est pas la fatigue du soir : c'est SIG, qui arrive avant l'épuisement. Repère la dernière fois où tu l'as senti, et regarde ce que tu étais en train d'accepter.".replace('SIG', (c.type && c.type.indexOf('Générateur') === 0) ? 'la frustration' : c.type === 'Projecteur' ? "l'amertume" : c.type === 'Manifesteur' ? 'la colère' : 'la déception') },
{ id:'decision', q:'Comment je prends une bonne décision ?', k:['decision','decider','decide','choisir','choix','autorite','hesiter'],
  a: c => { const m = { 'Sacrale': "Ta décision vient du ventre, et elle est immédiate : ça s'ouvre ou ça se serre. Elle dure deux secondes, puis la tête arrive et explique pourquoi ce serait quand même une bonne idée. La bonne décision est celle d'avant l'explication. Concrètement : ne réponds jamais le jour où l'on te demande un engagement de fond ; couche la question, et écoute le lendemain matin, à froid.", 'Émotionnelle': "Ta décision vient d'une vague, et la vague a besoin de temps. Tu ne décides pas au pic de l'enthousiasme, ni au fond de la contrariété : tu attends que la même idée te paraisse juste plusieurs jours de suite. Le test : si tu l'as encore envie trois jours après, c'est un oui ; si l'envie est retombée, c'était une réaction.", 'Splénique': "Ta décision vient d'un réflexe, très rapide, presque inaudible, et qui ne parle qu'une fois. C'est le petit recul, le malaise de deux secondes, la phrase que tu n'as pas dite. Le piège est de laisser la tête rejouer la scène ; la rate, elle, ne se répète pas.", 'Ego': "Ta décision passe par ton propre intérêt : ce que tu veux vraiment, ce que tu es prêt à engager de ta personne. Ce n'est pas de l'égoïsme, c'est ton moteur. Quand tu dis oui pour être gentil, tu le paies plus tard en rancune.", 'Auto-projetée': "Ta décision vient de ce que tu es, pas de ce qu'on attend de toi. Tu as besoin de parler à voix haute pour entendre ce que tu penses vraiment : c'est en parlant que la direction apparaît.", 'Mentale': "Ta décision se prend en parlant à plusieurs, dans un environnement qui ne te stresse pas. Tu n'as pas d'autorité intérieure unique : tu as besoin d'entendre ta propre pensée se formuler, puis de laisser reposer. Le risque est de décider pour clore le débat." }; return (m[c.autorite] || m['Sacrale']) + " Ton autorité est AUT : c'est elle qui décide, pour un prix, un client, un associé. La tête sert à préparer la question, jamais à trancher.".replace('AUT', String(c.autorite || '').toLowerCase()); } },
{ id:'type', q:'Comment je travaille avec mon type ?', k:['type','generateur','manifesteur','projecteur','reflecteur','strategie'],
  a: c => { const t = c.type || ''; if (t === 'Générateur') return "Générateur : ton moteur est le sacré, et il répond. Tu n'as pas à trouver des idées, tu as à choisir celle qui te répond vraiment. Ta stratégie est de répondre, pas de proposer : quand on te sollicite, ou quand tu vois quelque chose qui t'allume, là tu as de l'énergie pour des années. Ce qui te tue, c'est de démarrer sans réponse et de tenir par discipline."; if (t === 'Générateur Manifesteur') return "Générateur Manifesteur : tu as l'énergie du sacré et la vitesse du manifesteur, ce qui te fait partir vite, parfois trop. Ta stratégie tient en trois mots : répondre, puis informer. Réponds d'abord, parce que c'est le corps qui sait ; informe ensuite ceux que ça touche, parce que sans information ils te freinent, et ta colère vient de là."; if (t === 'Manifesteur') return "Manifesteur : tu démarres sans attendre, et c'est ton droit. Ton point de friction n'est pas le démarrage, c'est l'impact sur les autres : prévenir avant d'agir te coûte trente secondes et t'évite des mois de résistance. Tu n'as pas une énergie de fond illimitée : tu es fait pour des poussées courtes, pas pour tenir une cadence."; if (t === 'Projecteur') return "Projecteur : tu vois juste, mais ton énergie n'est pas faite pour porter le travail des autres. Ta stratégie est d'attendre l'invitation, pas par passivité, mais parce qu'une invitation te donne le droit d'entrer. Quand tu prends la place sans être invité, on te trouve intrusif, et tu t'épuises à convaincre. Ce que tu vends, c'est ton regard, pas tes heures."; return "Réflecteur : tu es une éponge et un miroir. Tu n'as pas de définition fixe, donc ta carte dit surtout l'état du lieu où tu es. Ta stratégie est d'attendre un cycle lunaire avant les grandes décisions, et de choisir avec soin les endroits et les gens où tu passes du temps."; } },
{ id:'prix', q:'Comment je fixe mes prix ?', k:['prix','tarif','facturer','combien','marge'],
  a: c => "Ton prix ne se décide pas en comparaison, il se décide au corps. Prends trois montants et observe : l'un te serre le ventre, l'autre te laisse indifférent, le troisième te met mal à l'aise mais tient." + (c.autorite === 'Émotionnelle' ? "Chez toi la réponse est émotionnelle : annonce un prix et regarde ce que tu ressens deux jours plus tard, pas sur le moment." : "Chez toi la réponse est immédiate : c'est le montant qui ne te fait ni serrer ni t'effondrer qui est juste.") + " Un tarif trop bas ne t'apporte pas plus de clients, il t'apporte les clients qui négocient. Et un prix juste se tient sans argumentaire : si tu dois le défendre pendant vingt minutes, il n'était pas juste." },
{ id:'lancer', q:'Comment je lance un projet ?', k:['lancer','projet','demarrer','creer','entreprise','produit'],
  a: c => { const t = c.type || ''; if (t.indexOf('Générateur') === 0) return "Tu ne lances pas un projet parce que tu l'as décidé : tu le lances parce que quelque chose t'a répondu. Le test est simple : as-tu envie de t'y mettre maintenant, ou penses-tu que tu devrais ? Si c'est devrais, attends : l'énergie viendra avec la réponse, pas avant. Une fois le oui là, vas-y sans plan de trois ans, par étapes que tu peux tenir."; if (t === 'Manifesteur') return "Tu peux partir seul et vite, et c'est ta force. Le seul préalable est d'informer les personnes concernées avant, pas après : ton projet avance mieux quand il ne surprend personne. Découpe en poussées de deux à trois semaines, avec une vraie coupure entre elles."; if (t === 'Projecteur') return "Ne lance pas seul dans ton coin : commence par le montrer à trois personnes qui comptent pour toi, et attends leur invitation. Un projecteur qui lance sans invitation se retrouve à pousser un projet que personne ne tire. Ton offre marche mieux quand elle répond à une demande déjà formulée."; return "Lance après un cycle lunaire, et pas le jour même de l'idée. Parle-en à des gens différents pendant trois semaines : le projet change de forme selon les lieux, et c'est normal, c'est toi qui captes."; } },
{ id:'profil', q:'Que dit mon profil sur ma façon de travailler ?', k:['profil','ligne','3/6','1/3','2/4','5/1','4/6'],
  a: c => { const p = String(c.profil || '').split('/'); const m = { '1': "la ligne 1 cherche à comprendre avant d'agir : tu as besoin de fondations solides, et tu es mal à l'aise quand tu ne maîtrises pas le sujet.", '2': "la ligne 2 a un don naturel qu'elle ne voit pas elle-même : on vient te chercher pour ce que tu fais sans effort.", '3': "la ligne 3 apprend en essayant, en se trompant et en recommençant : tes erreurs ne sont pas des accidents, c'est ta méthode.", '4': "la ligne 4 avance par les liens : tes opportunités viennent de gens qui te connaissent déjà, pas des inconnus.", '5': "la ligne 5 est attendue comme quelqu'un qui résout : on projette sur toi, et tu dois choisir les projets où tu peux vraiment tenir.", '6': "la ligne 6 avance par étapes, avec une période d'essais puis un recul : tu deviens une référence en vieillissant, pas tout de suite." }; return 'Ton profil est ' + c.profil + '. ' + (m[p[0]] || '') + ' ' + (m[p[1]] || '') + " Concrètement, pour ton business : ne construis pas ta méthode sur ce que tu admires chez les autres lignes, construis-la sur ta façon d'apprendre."; } },
{ id:'rythme', q:'Quel est mon rythme de travail ?', k:['rythme','horaire','cadence','repos','semaine','organisation'],
  a: c => ((c.definition && c.definition.indexOf('simple') >= 0) ? "Ta définition est simple : tu as un fonctionnement d'un seul bloc, cohérent, qui ne change pas selon les contextes. Tu peux donc tenir une cadence régulière, à condition qu'elle respecte ton moteur." : "Ta définition n'est pas simple, ce qui veut dire que tu fonctionnes par blocs qui ne se parlent pas toujours, et que ton rythme change selon ce que tu fais. Ne cherche pas un rythme unique, cherche un rythme par activité.") + " Tes centres définis te donnent une base stable. Le reste est ouvert, donc influençable : c'est là que tu prends le rythme des autres sans t'en rendre compte. Un bon test : une semaine sans rendez-vous le matin, et tu sauras si ton corps préfère le calme d'abord." },
{ id:'mental', q:'Pourquoi je pense trop ?', k:['pense','mental','tete','rumination','angoiss','dormir'],
  a: c => (a(c,'head') && a(c,'ajna') ? "Ta tête et ton ajna sont définis : tu as une façon de penser qui tient debout, et elle tourne en boucle parce qu'elle est puissante, pas parce qu'elle est juste." : "Ta tête ou ton ajna sont ouverts : tu prends les questions des autres et tu les portes comme les tiennes. Ce n'est pas ta pensée qui tourne, c'est celle des autres que tu as ramassée.") + (a(c,'ajna') ? '' : " La sortie n'est pas de mieux penser, c'est de changer de lieu : une tête ouverte a besoin d'un environnement qui ne l'aspire pas.") + " Une règle qui marche : aucune décision importante après 21 h. Le mental n'a pas de fin, il a une heure de fermeture." },
{ id:'regard', q:'Pourquoi je dépends du regard des autres ?', k:['regard','jugement','image','comparer','approbation'],
  a: c => (!a(c,'g') ? "Ton centre G est ouvert : ton identité se construit dans le lieu et avec les gens, et tu peux te perdre à force de t'adapter. Ce n'est pas un défaut, c'est une sensibilité : choisis les lieux, ils te définissent plus que tu ne crois." : "Ton centre G est défini : tu as une direction stable, et ce que tu ressens comme un jugement vient plutôt de la gorge ou du cœur ouverts, qui cherchent l'approbation.") + (!a(c,'heart') ? " Ton cœur est ouvert : tu veux prouver ta valeur, et tu prends chaque retour comme une note. Ta valeur n'est pas à démontrer, elle est à reconnaître." : '') + " Le test : quand tu te sens jugé, demande-toi si la personne a vraiment dit quelque chose, ou si c'est toi qui as rempli le silence." },
{ id:'clients', q:'Comment je choisis mes clients ?', k:['client','prospect','clientele','demande'],
  a: c => "Choisis ceux pour qui tu as une réponse immédiate, pas ceux qui te flattent." + (c.type === 'Projecteur' ? " Chez toi, l'invitation est le filtre : un client qui ne te demande rien mais que tu veux convaincre sera le plus difficile de tous." : " Chez toi, le oui du corps est le filtre : un client qui te serre le ventre au premier appel le fera aussi au troisième mois.") + " Tes meilleurs clients arrivent par ce que tu montres de ton travail réel, essais compris, et non par un discours parfait. Méfie-toi de ceux qui demandent une exception avant même de commencer." },
{ id:'equipe', q:'Comment je travaille en équipe ?', k:['equipe','associe','collaborateur','manager','groupe'],
  a: c => "En groupe, tu ne fonctionnes plus comme seul : la rencontre crée des canaux que personne ne porte." + (a(c,'sacral') ? " Ton sacré défini te donne de l'énergie de fond : tu es souvent celui sur qui le groupe s'appuie, même quand personne ne le dit." : " Ton sacré est ouvert : tu ne peux pas être la pile du groupe, et tu t'épuises si on te le demande.") + " Le test utile avant de s'associer : regardez qui porte quoi, canal par canal, plutôt que qui est le chef. La carte du groupe, sur cette page, fait ce travail pour trois à cinq personnes." },
{ id:'croix', q:"C'est quoi ma croix d'incarnation ?", k:['croix','incarnation','mission','vocation'],
  a: c => {
    const brut = String(c.cross || '');
    const nom = brut.split(' · ')[0] || '';
    const portes = (brut.split(' · ')[1] || '').split(' | ');
    const angle = String(c.ang || '').toLowerCase();
    const sensAngle = angle.indexOf('droit') >= 0 ? "C'est une croix d'angle droit : ton thème se creuse dans un champ précis, avec les mêmes personnes et le même sujet pendant longtemps, et c'est cette profondeur qui te rend crédible." : angle.indexOf('juxtaposition') >= 0 ? "C'est une croix de juxtaposition : ton thème est fixe, tu n'as pas à le chercher, tu as à le vivre sans te laisser détourner." : angle.indexOf('gauche') >= 0 ? "C'est une croix d'angle gauche : ton thème se réalise à travers les autres, par les rencontres et les situations que tu ne choisis pas entièrement." : '';
    const lisible = portes.length === 2 ? " Tes quatre portes sont " + portes[0].split('/').join(' et ') + " du côté conscient, " + portes[1].split('/').join(' et ') + " du côté inconscient." : '';
    return "Ta croix est " + nom + "." + lisible + " " + sensAngle + " Elle ne dit pas un métier, elle dit un thème : la façon dont tu es fait pour occuper ta place. Elle devient visible quand tu arrêtes de chercher ta mission pour regarder ce que tu fais déjà quand personne ne te regarde. En business, elle donne le sujet sur lequel tu es crédible sans avoir à te vendre."; } },

{ id:'variables', q:'À quoi servent mes variables ?', k:['variable','determination','environnement','perspective','motivation','cognition','fleche'],
  a: c => { const v = c.vars || {}; return "Tes variables décrivent le corps, pas la personnalité." + (v.determination ? ' Ta détermination est ' + v.determination + '.' : '') + (v.environnement ? ' Ton environnement est ' + v.environnement + '.' : '') + (v.perspective ? ' Ta perspective est ' + v.perspective + '.' : '') + (v.motivation ? ' Ta motivation est ' + v.motivation + '.' : '') + (v.sens ? ' Ton sens est ' + v.sens + '.' : '') + " Ton environnement est un des réglages les plus concrets de la carte : change-le, et tu verras la différence avant de changer quoi que ce soit d'autre."; } },
{ id:'genes', q:'Quelles sont mes clés génétiques ?', k:['gene','cle','cles','ombre','don','siddhi','perle','sequence'],
  a: c => {
    const S = clesDe(c);
    const cle = k => k.sphere + ' ' + k.gate + '.' + k.line + ' : ' + k.ombre + ' → ' + k.don;
    const lw = S.find(k => k.sphere === "Life's Work");
    const act = S.filter(k => k.sequence === 'Activation');
    const venus = S.filter(k => k.sequence === 'Vénus');
    const perle = S.filter(k => k.sequence === 'Perle');
    return "Tes clés se lisent sur onze sphères, prises sur tes activations, chacune avec sa ligne." +
      (act.length ? " D'abord tes quatre sphères d'Activation, ce que tu es : " + act.map(cle).join(' ; ') + '.' : '') +
      (venus.length ? ' Puis celles de Vénus, ce qui t\'attire et te fait fuir : ' + venus.map(cle).join(' ; ') + '.' : '') +
      (perle.length ? " Enfin ta Séquence de la Perle, ce que tu laisses : " + perle.map(cle).join(' ; ') + ". C'est la plus utile pour un positionnement : elle parle de ce qui reste quand tu as fini de travailler." : '') +
      " Chaque clé a trois états : l'ombre, où elle se subit ; le don, où elle devient une compétence ; le siddhi, où elle ne demande plus rien." +
      (lw ? " Commence par ta Life's Work, porte " + lw.gate + '.' + lw.line + " : c'est ce que tu es venu faire, donc ce que tu vends sans le savoir." : '');
  } },
{ id:'nonsoi', q:"C'est quoi le non-soi ?", k:['non-soi','non soi','frustration','amertume','colere','deception'],
  a: c => "Le non-soi est le signal qui te prévient que tu t'es écarté de toi. Chez toi, c'est SIG.".replace('SIG', (c.type && c.type.indexOf('Générateur') === 0) ? 'la frustration' : c.type === 'Projecteur' ? "l'amertume" : c.type === 'Manifesteur' ? 'la colère' : 'la déception') + " Il n'est pas à supprimer, il est à écouter tôt : trente secondes de frustration au bon moment évitent trois mois d'épuisement. La question utile n'est pas pourquoi je suis frustré, mais qu'est-ce que je viens d'accepter sans que ça me réponde." },
{ id:'vente', q:'Comment vendre sans me forcer ?', k:['vend','vente','prospecter','pitch','convaincre','offre'],
  a: c => "Tu ne vends pas en convainquant, tu vends en montrant." + (c.type === 'Projecteur' ? " Montre ton travail à ceux qui te le demandent déjà : ton taux de réponse sera bien meilleur qu'avec des inconnus." : c.type === 'Manifesteur' ? " Dis ce que tu fais et pourquoi, avant de le faire : l'information remplace l'argumentaire." : " Fais essayer, montre le résultat, laisse les gens répondre : ton offre se vend mieux quand elle peut être refusée.") + " Ta phrase de vente doit être compréhensible par quelqu'un qui ne connaît pas le design humain : si tu dois expliquer ton vocabulaire avant de parler de son problème, tu as perdu." },
{ id:'doute', q:'Que faire quand je doute ?', k:['doute','perdu','bloque','peur','procrastin','decourage'],
  a: c => "Le doute n'est pas une information sur le projet, c'est une information sur l'état de ton corps. Commence par le plus concret : ton lieu de travail, ton sommeil, ce que tu manges." + " Ensuite seulement, reviens à la décision : écoute la première réponse du corps, avant l'argumentaire." + " Et rappelle-toi ceci : un projet qui te demande de te contredire en permanence n'est pas le tien." }
,{ id:'lilith', q:"C'est quoi Lilith et Chiron ?", k:['lilith','chiron','blessure','refus'],
  a: c => { const L=c.lilith||{}, C=c.chiron||{}; const pos=o=> (o&&o.personnalite&&o.design) ? (o.personnalite.gate+'.'+o.personnalite.line+' en conscient, '+o.design.gate+'.'+o.design.line+' en inconscient') : null; const pl=pos(L), pc=pos(C); return "Lilith et Chiron sont deux points calculés en plus des planètes classiques, et ils parlent de deux choses concrètes." + " Lilith montre le sujet sur lequel tu ne cèdes pas : celui où tu préfères payer le prix plutôt que te soumettre. C'est souvent ce qui rend un positionnement crédible, parce que les clients sentent qu'il n'est pas négociable." + (pl ? " Chez toi, elle tombe en porte " + pl + "." : "") + " Chiron montre une blessure ancienne devenue compétence : ce que tu sais réparer chez les autres parce que tu l'as traversé. Il se vend comme une expérience acquise, jamais comme une histoire de réparation." + (pc ? " Chez toi, il tombe en porte " + pc + "." : "") + " Les deux se lisent comme un éclairage, pas comme une étiquette."; } },
{ id:'lieu', q:'Quel lieu de travail me convient ?', k:['lieu','bureau','espace','endroit','lumiere','open space'],
  a: c => { const v=c.vars||{}; return "Ton environnement est un réglage du corps, pas un détail de confort." + (v.environnement ? " Le tien est " + v.environnement + "." : "") + " Le test qui vaut : deux semaines dans deux lieux différents, et tu notes trois choses — la vitesse à laquelle tu décides, ta fatigue à 17 h, et ta capacité à dire non. Le lieu juste ne se ressent pas comme une préférence, il se ressent comme un soulagement."; } },
{ id:'deux', q:'Comment ça se passe à deux ?', k:['deux','couple','duo','partenaire','conjoint'],
  a: c => "À deux, on ne compare pas les cartes : on regarde ce que la rencontre crée." + " Quatre choses comptent : les canaux que vous complétez, un seul tenant chaque porte, c'est l'attirance ; ceux que vous partagez entiers, où vous fonctionnez pareil et où personne ne réveille l'autre ; ceux qu'un seul tient en entier, où l'autre est invité ; et les portes en double, même point fixe et même angle mort." + (a(c,'sacral') ? " Ton sacré défini fait que tu peux porter longtemps : attention à ne pas devenir la pile de l'autre." : " Ton sacré ouvert fait que tu prends l'énergie de l'autre : choisis des rythmes qui te reposent, pas ceux qui te surexcitent.") + " La carte à deux, sur cette page, calcule tout ça pour vous deux." },
{ id:'canaux', q:"C'est quoi mes canaux ?", k:['canal','canaux'],
  a: c => { const ch = (c.channels || []); const liste = ch.slice(0, 6).map(x => x[0] + '-' + x[1]).join(', ');
    return "Un canal, c'est deux portes reliées : quand les deux sont activées, le centre entre elles se définit et la compétence devient stable." +
      (ch.length ? (ch.length > 1 ? " Chez toi, " + ch.length + " canaux sont complets : " : " Chez toi, un seul canal est complet : ") + liste + (ch.length > 6 ? ", et d'autres" : "") + "." : " Chez toi, aucun canal n'est complet : tes centres restent ouverts, et c'est justement là que tu prends l'état des autres.") +
      " Un canal ne se travaille pas, il se nomme : c'est ce que tu mets dans ta présentation, pas ce que tu expliques à l'intérieur. Si tu dois le justifier, tu n'as pas encore trouvé le mot du client." + ch.slice(0, 2).map(function (x) { const t = CANAUX_TXT[x[0] + '-' + x[1]]; return t ? ' Le canal ' + x[0] + '-' + x[1] + ' : ' + t : ''; }).join(''); } },
{ id:'portes', q:"Quelles portes sont activées chez moi ?", k:['porte','portes','activation','activations','mes portes'],
  a: c => {
    const ACTS = ['Sun','Earth','Node','SouthNode','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];
    const vues = [];
    for (const p of ACTS) for (const voie of ['personality','design']) {
      const x = c[voie] && c[voie][p];
      if (x && !vues.some(y => y.g === x.gate)) vues.push({ g: x.gate, l: x.line, nom: GATE_NAMES[x.gate] || '' });
    }
    const liste = vues.slice(0, 8).map(v => v.g + (v.nom ? ' ' + v.nom : '')).join(', ');
    const sun = c.personality && c.personality.Sun;
    return "Ta carte active " + vues.length + " portes différentes : " + liste + (vues.length > 8 ? ', et ' + (vues.length - 8) + " autres" : '') + "." +
      (sun ? " Celle qui compte le plus pour te présenter est la " + sun.gate + " " + (GATE_NAMES[sun.gate] || '') + ", ligne " + sun.line + " : c'est ce que tu montres sans y penser, donc ce que les gens viennent chercher chez toi." : '') +
      " Une porte ne se récite pas : elle se reconnaît dans une scène vécue. Prends celle qui te parle, cherche un moment de la semaine dernière où elle s'est exprimée, et garde cette scène comme preuve plutôt qu'une définition." +
      " Le détail des 64 portes et de leurs six lignes est sur la page des portes."; } },
{ id:'centres', q:"Ça veut dire quoi, un centre défini ou ouvert ?", k:['centre','centres','defini','défini','ouvert','ouverts','definis'],
  a: c => {
    const FONC = { head:'la pression des questions', ajna:'la façon de penser et de trier', throat:'la parole et la mise en mots', g:'l’identité et la direction', heart:'la volonté et le rapport à la valeur', spleen:'l’instinct et la vigilance', sacral:'l’énergie de travail et le plaisir', sp:'l’émotion et le climat relationnel', root:'la pression du temps et de l’urgence' };
    const def = (c.definedCentres || []).slice();
    const tous = Object.keys(FONC);
    const ouv = tous.filter(k => !def.includes(k));
    const nomD = def.map(k => (k === 'g' ? 'G' : centre(k).toLowerCase())).join(', ');
    const nomO = ouv.map(k => (k === 'g' ? 'G' : centre(k).toLowerCase())).join(', ');
    return (def.length ? "Chez toi, " + (def.length > 1 ? def.length + " centres sont définis : " + nomD + ". " : "un centre est défini : " + nomD + ". ") + "Ce sont des fonctions stables, celles que tu peux vendre sans effort : elles tournent même quand tu ne t'en occupes pas." : "Aucun centre n'est défini chez toi : tout passe par la relation, et ta force est justement de sentir les autres.") +
      (ouv.length ? " Les autres sont ouverts (" + nomO + ") : là, tu prends l'état de la pièce et tu l'amplifies. " : "") +
      " En pratique, un centre ouvert n'est pas un défaut à corriger : c'est un lieu où tu as besoin de vérifier avant de conclure, parce que ce que tu ressens à cet endroit vient souvent de l'extérieur." +
      " Ce qui se vend, ce sont les centres définis ; ce qui s'explique, ce sont les ouverts."; } },
{ id:'penta', q:"C'est quoi le Penta ?", k:['penta','carte du groupe','cinq personnes','trois personnes'],
  a: c => "À partir de trois personnes, un groupe forme une carte à part : elle ne dit pas qui vous êtes chacun, elle dit ce que la rencontre définit." +
    " On y lit quatre choses : les canaux qui n'existent chez personne et qui apparaissent à plusieurs, ceux que tu portes seul et que tu continues de porter pour le groupe, ceux qui restent à moitié et qui demandent un accord explicite, et les centres que le groupe définit alors qu'ils sont ouverts chez chacun." +
    " C'est l'outil le plus concret pour une famille, une équipe ou une colocation : il déplace la question du chef vers celle de qui porte quoi. La carte du groupe, sur cette page, le calcule pour trois à cinq personnes." },
{ id:'heure', q:"Et si je ne connais pas mon heure de naissance ?", k:['heure de naissance','heure exacte','acte de naissance','naissance','fuseau','minute'],
  a: c => "Ne prends pas midi par défaut sans le dire : quelques heures changent parfois le profil, l'autorité et cinq variables sur six." +
    " La méthode est simple. Calcule les deux bornes de ce que tu sais — par exemple 8 h et 10 h — et compare les deux cartes." +
    " Si elles sont identiques, l'incertitude ne change rien : ta carte est fiable. Si seul le profil change, lis les deux descriptions et garde celle que tu reconnais dans ta façon d'avancer." +
    " Si l'autorité change, c'est l'expérience qui tranche : décides-tu dans l'instant, au ventre, ou après avoir laissé passer une vague émotionnelle ?" +
    " L'heure exacte figure sur ton acte de naissance, à demander gratuitement à la mairie de ta commune de naissance. Le détail de la démarche est sur la page consacrée à l'heure de naissance." },
  { id:'transit', q:"Et le ciel aujourd'hui, il me fait quoi ?", k:['transit','du ciel','le ciel','planetes','astres'],
  a: c => { const t = ciel(new Date()); const sole = t.gates.Sun, lune = t.gates.Moon;
    let x = "Le ciel bouge, ta carte non : en ce moment le Soleil est dans la porte " + sole.gate + " (" + (GATE_NAMES[sole.gate] || '') + "), ligne " + sole.line + ", et la Lune dans la porte " + lune.gate + ", ligne " + lune.line + ".";
    x += t.centres.length
      ? " Le ciel referme " + t.centres.length + " centre" + (t.centres.length > 1 ? "s" : "") + " à lui seul (" + t.centres.map(k => centre(k)).join(', ') + ") : c'est rare, et cela ne compte que si " + (t.centres.length > 1 ? "ces centres sont ouverts" : "ce centre est ouvert") + " chez toi."
      : " Aucun canal n'est complet dans le ciel : aucun centre ne se referme de l'extérieur, il n'allume que des portes isolées.";
    if (!c || !c.activatedGates) { x += " Pour savoir ce que ce ciel allume chez toi, calcule ta carte d'abord : sans elle, un transit ne dit rien de personnel."; return x; }
    const s = surLaCarte(c, t);
    x += s.portesTouchees.length
      ? " Sur ta carte, " + s.portesTouchees.length + " porte" + (s.portesTouchees.length > 1 ? "s sont allumées" : " est allumée") + " : " + s.portesTouchees.join(', ') + "."
      : " Aucune des portes de ta carte n'est allumée en ce moment.";
    if (s.tenus.length) x += " " + s.tenus.map(o => o.canal).join(', ') + " : " + (s.tenus.length > 1 ? "ce sont des canaux à toi, tenus, donc renforcés" : "c'est un canal à toi, tenu, donc renforcé") + ".";
    if (s.gagnes.length) x += " Chez toi, " + s.gagnes.map(k => centre(k)).join(' et ') + " se défi" + (s.gagnes.length > 1 ? "nissent" : "nit") + " temporairement : " + (s.gagnes.length > 1 ? "ces centres sont ouverts" : "ce centre est ouvert") + " chez toi, tu sens passer une énergie qui n'est pas la tienne.";
    x += " Rien de tout cela ne change ton type, ton autorité ni ton profil. La page sur le transit montre le détail, avec les deux graphiques.";
    return x; } },
  { id:'retour', q:"Et mon retour solaire, c’est quand ?", k:['retour solaire','retour du soleil','anniversaire','nouvelle annee'],
  a: c => {
    if (!c || !c.personality || !c.personality.Sun) return "Le retour solaire est l’instant où le Soleil revient exactement à la place qu’il occupait à ta naissance : c’est ta nouvelle année, lue sur une carte complète comparée à la tienne. Il faut ta carte pour le calculer, le calculateur est en haut de cette page.";
    const now = new Date();
    let annee = now.getUTCFullYear();
    let r = retourSolaire(c, annee);
    const t = Date.UTC(r.dateUTC.annee, r.dateUTC.mois - 1, r.dateUTC.jour, r.dateUTC.h, r.dateUTC.minutes);
    if (t < now.getTime()) { annee += 1; r = retourSolaire(c, annee); }
    const MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
    const d = r.dateUTC, ch = r.change;
    let x = "Ton retour solaire tombe le " + d.jour + " " + MOIS[d.mois - 1] + " " + d.annee + ", à " + d.h + " h " + String(d.minutes).padStart(2, '0') + " (heure universelle). Ce jour-là, le Soleil revient exactement à sa position natale : c’est ta nouvelle année, lue sur une carte complète comparée à la tienne.";
    if (!ch.type && !ch.autorite && !ch.profil && !ch.croix) x += " Ni type, ni autorité, ni profil, ni croix ne changent : l’année se lit comme une continuité, pas comme une rupture.";
    else x += " Ce qui bouge : " + [ch.type ? "le type" : "", ch.autorite ? "l’autorité" : "", ch.profil ? "le profil" : "", ch.croix ? "la croix" : ""].filter(Boolean).join(", ") + ".";
    if (ch.centresGagnes.length) x += " Le ciel du retour referme " + ch.centresGagnes.map(k => centre(k)).join(", ") + ", ouvert" + (ch.centresGagnes.length > 1 ? "s" : "") + " chez toi le reste de l’année.";
    if (ch.centresPerdus.length) x += " Il laisse ouvert" + (ch.centresPerdus.length > 1 ? "s" : "") + " " + ch.centresPerdus.map(k => centre(k)).join(", ") + ", que tu portes d’habitude.";
    if (ch.canauxGagnes.length) x += " Canaux qui apparaissent : " + ch.canauxGagnes.join(", ") + ".";
    if (ch.canauxPerdus.length) x += " Canaux qui s’effacent : " + ch.canauxPerdus.join(", ") + ".";
    x += " Le retour colore l’année, il ne te change pas : ta carte reste ta carte.";
    return x;
  } }
];

const PL_NAMES = { Sun: 'Soleil', Earth: 'Terre', Node: 'nœud Nord', SouthNode: 'nœud Sud', Moon: 'Lune', Mercury: 'Mercure', Venus: 'Vénus', Mars: 'Mars', Jupiter: 'Jupiter', Saturn: 'Saturne', Uranus: 'Uranus', Neptune: 'Neptune', Pluto: 'Pluton' };

// Une porte précise : « porte 25 », « la porte 25.3 », « gate 25 ».
function repondrePorte(g, c) {
  const p = PORTES_COURT[g];
  if (!p) return null;
  const ou = [];
  if (c) for (const [voie, mot] of [['personality', 'conscient'], ['design', 'inconscient']]) {
    for (const pl of Object.keys(PL_NAMES)) {
      const a = c[voie] && c[voie][pl];
      if (a && Number(a.gate) === g) ou.push(PL_NAMES[pl] + ' ' + mot + ', ligne ' + a.line);
    }
  }
  let x = 'Porte ' + g + ' — ' + p.n + '. Ombre : ' + p.o + ' ; don : ' + p.d + ' ; siddhi : ' + p.s + '. ' + p.t;
  if (!c) x += ' Calcule ta carte en haut de cette page pour savoir si elle est activée chez toi.';
  else if (ou.length) x += ' Chez toi, elle est activée : ' + ou.join(' ; ') + '. C’est une énergie qui t’est donnée : tu n’as pas à la fabriquer, seulement à ne pas la laisser travailler depuis son ombre.';
  else x += ' Elle n’est pas activée dans ta carte : c’est une porte ouverte, que tu colores des autres et du transit. Tu la vis surtout quand quelqu’un qui la porte est là. Rien à porter pour toi.';
  return x;
}

// Un canal précis : « canal 5-15 », « canal 10 et 20 ».
function repondreCanal(a, b, c) {
  const cle = CANAUX_TXT[a + '-' + b] ? a + '-' + b : CANAUX_TXT[b + '-' + a] ? b + '-' + a : null;
  if (!cle) return null;
  const defini = !!(c && c.channels && c.channels.some(ch => String(ch[0]) + '-' + String(ch[1]) === cle || String(ch[1]) + '-' + String(ch[0]) === cle));
  let x = 'Canal ' + cle + ' — ' + CANAUX_TXT[cle] + ' ';
  if (!c) x += 'Calcule ta carte en haut de cette page pour savoir s’il est défini chez toi.';
  else if (defini) x += 'Chez toi il est défini : tu le portes en permanence, c’est une compétence stable que tu ne perds pas.';
  else x += 'Chez toi il n’est pas défini : tu l’empruntes quand tu es avec quelqu’un qui le porte, puis tu le rends. Ce n’est pas une pièce à toi.';
  return x;
}


// Un centre précis : « le sacré », « mon centre G », « la rate est-elle ouverte ? ».
const NOMS_CENTRE = [
  ['sacral', /\b(?:le|mon|ton|son|du|au|ce|cet|centre)\s+sacre\b|\b(?:le|mon|ton|son|du|au|ce|cet|centre)\s+sacral(?:e|es|aux)?\b|\bsacral\b/],
  ['sp', /\bplexus\b|\bcentre\s+emotionnel(?:le)?\b/],
  ['spleen', /\bspleen\b|\b(?:la|ma|ta|sa|mon|ton|son|du|au|une|centre)\s+rate\b|\bsplenique\b/],
  ['heart', /\bego\b|\b(?:le|mon|ton|son|du|au|ce|cet|centre)\s+coeur\b/],
  ['throat', /\bgorge\b/],
  ['ajna', /\bajna\b/],
  ['head', /\b(?:la|ma|ta|sa|mon|ton|son|du|au|une|centre)\s+tete\b/],
  ['g', /\b(?:centre\s+g|(?:le|mon|ton|son|du|au|ce)\s+g)\b/],
  ['root', /\b(?:la|ma|ta|sa|mon|ton|son|du|au|une|centre)\s+racine\b/]
];

function repondreCentre(cle, c) {
  const x = CENTRES[cle];
  if (!x) return null;
  let s = x.nom + ' — ' + x.theme + ' ';
  if (!c || !Array.isArray(c.definedCentres)) return s + 'Calcule ta carte en haut de cette page pour savoir s’il est défini ou ouvert chez toi. S’il est défini : ' + x.defini + ' S’il est ouvert : ' + x.ouvert + ' Dans les deux cas, quand ça déraille : ' + x.deraille + '. Au travail : ' + x.travail;
  const def = c.definedCentres.indexOf(cle) >= 0;
  if (def) s += 'Chez toi, ce centre est défini : ' + x.defini + ' C’est une fonction stable, qui tourne même quand tu ne t’en occupes pas : c’est ce que tu portes.';
  else s += 'Chez toi, ce centre est ouvert : ' + x.ouvert + ' C’est une prise de courant : tu prends l’état des autres à cet endroit, donc tu vérifies avant de conclure.';
  s += ' Quand ça déraille : ' + x.deraille + '. Au travail : ' + x.travail;
  s += ' La question à te poser : ' + x.question;
  return s;
}


// Un type précis : « c'est quoi un projecteur ? », « le générateur manifesteur ».
const NOMS_TYPE = [
  ['generateur-manifesteur', /\bgenerateur\s+manifesteur\b/],
  ['generateur', /\bgenerateur\b/],
  ['manifesteur', /\bmanifesteur\b/],
  ['projecteur', /\bprojecteur\b/],
  ['reflecteur', /\breflecteur\b/]
];
const sansAccent = x => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function repondreType(cle, c) {
  const x = TYPES[cle];
  if (!x) return null;
  let s = x.nom + ' — environ ' + x.part + ' des cartes. Stratégie : ' + x.strategie + ' Signature : ' + x.signature + ' ; pas à soi : ' + x.nonSoi + '. On le reconnaît à ' + x.reconnait + '. Au travail : ' + x.travail + ' L’erreur classique : ' + x.erreur + ' La question à te poser : ' + x.question;
  if (c && c.type) s += sansAccent(c.type) === sansAccent(x.nom) ? ' C’est ton type.' : ' Toi, ton type est ' + c.type + '.';
  else s += ' Calcule ta carte en haut de cette page pour connaître le tien.';
  return s;
}


// Une autorité précise : « c'est quoi l'autorité émotionnelle ? », « mon autorité est sacrale ».
const NOMS_AUTORITE = [
  ['auto-projetee', /auto[\s-]?projetee?\b/],
  ['emotionnelle', /\bemotionnel(?:le)?\b/],
  ['splenique', /\bsplenique\b/],
  ['sacrale', /\bsacrale\b/],
  ['environnement', /\benvironnement\b|\bmentale?\b/],
  ['lunaire', /\blunaire\b/],
  ['ego', /\bego\b/]
];
function cleDAutorite(t) {
  const n = sansAccent(t).replace(/[^a-z]/g, '');
  if (n === 'sacrale') return 'sacrale';
  if (n === 'emotionnelle') return 'emotionnelle';
  if (n === 'splenique') return 'splenique';
  if (n === 'ego') return 'ego';
  if (n === 'autoprojetee') return 'auto-projetee';
  if (n === 'environnement' || n === 'mentale') return 'environnement';
  if (n === 'lunaire') return 'lunaire';
  return null;
}
function repondreAutorite(cle, c) {
  const x = AUTORITES[cle];
  if (!x) return null;
  let s = x.nom + ' — pour qui : ' + x.pour + ' Temps de décision : ' + x.temps + ' Comment ça marche : ' + x.comment + ' Au quotidien : ' + x.quotidien + ' L’erreur classique : ' + x.erreur + ' La question à te poser : ' + x.question;
  if (c && c.autorite) {
    const sienne = cleDAutorite(c.autorite);
    s += sienne === cle ? ' C’est ton autorité.' : ' Toi, ton autorité est ' + c.autorite + '.';
  } else s += ' Calcule ta carte en haut de cette page pour connaître la tienne.';
  return s;
}


// Un profil précis : « c'est quoi le profil 3/6 ? », « le 5/1 ».
function repondreProfil(code, c) {
  const x = PROFILS[code];
  if (!x) return null;
  let s = x.nom + '. ' + x.intro + ' Au travail : ' + x.travail + ' L’erreur classique : ' + x.erreur + ' La question à te poser : ' + x.question;
  if (c && c.profil) s += String(c.profil) === code ? ' C’est ton profil.' : ' Toi, ton profil est ' + c.profil + '.';
  else s += ' Calcule ta carte en haut de cette page pour connaître le tien.';
  return s;
}


// Une variable précise : « c'est quoi la détermination ? », « ma cognition », « mon environnement ».
const NOMS_VARIABLE = [
  ['determination', /\bdetermination\b|\bc'est[- ]?quoi\s+(?:la\s+|une\s+)?digestion\b|\bma\s+digestion\b|\bla\s+digestion\s+en\s+design\b/],
  ['cognition', /\bcognition\b/],
  ['environnement', /\benvironnement\b/],
  ['perspective', /\bperspective\b/],
  ['motivation', /\bmotivation\b/],
  ['sens', /\b(?:variable|valeur)\s+(?:du\s+|de\s+)?sens\b|\bmon\s+sens\b|\bton\s+sens\b|\bc'est[- ]?quoi\s+(?:le\s+|ton\s+|mon\s+)?sens\b/]
];
function repondreVariable(cle, c) {
  const x = VARIABLES[cle];
  if (!x) return null;
  let s = x.nom + ' — ' + x.definition + ' ' + x.detail + ' ';
  if (c && c.vars && c.vars[cle]) {
    const brut = String(c.vars[cle]);
    const base = brut.split(' · ')[0].trim();
    const phrase = x.valeurs[base];
    s += 'Sur ta carte : ' + brut + '.' + (phrase ? ' ' + base + ' : ' + phrase : '');
  } else {
    s += 'Les six valeurs sont : ' + Object.keys(x.valeurs).join(', ') + '. Calcule ta carte en haut de cette page pour voir la tienne.';
  }
  s += ' La question à te poser : ' + x.question;
  return s;
}

export function repondre(texte, c) {
  const t = (texte || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'");
  const mc = t.match(/\bcanal(?:aux)?\s*(?:n\s*[°o]\s*)?(\d{1,2})\s*(?:-|–|—|et|\/)\s*(\d{1,2})\b/);
  if (mc) { const r = repondreCanal(+mc[1], +mc[2], c); if (r) return { id: 'canal-' + mc[1] + '-' + mc[2], question: 'Canal ' + mc[1] + '-' + mc[2], texte: r }; }
  const mp = t.match(/\b(?:porte|gate)\s*(?:n\s*[°o]\s*)?(\d{1,2})(?:\s*[.,]\s*(\d))?\b/);
  if (mp) { const r = repondrePorte(+mp[1], c); if (r) return { id: 'porte-' + mp[1], question: 'Porte ' + mp[1], texte: r }; }
  // Un centre précis, seulement si la phrase parle bien du centre (sinon « ma tête tourne » resterait une question sur le mental).
  const tc = t.replace(/œ/g, 'oe');
  // Une croix nommée, un angle ou la définition : les croix de la page croix.html.
  const rc = repondreCroix(tc, c);
  if (rc) return { id: 'croix-theme', question: 'Croix', texte: rc };
  // Une ligne précise (1 à 6) ou les six lignes : après les portes, pour ne pas prendre « porte 25 ligne 3 ».
  const rl = repondreLigne(tc, c);
  if (rl) return { id: 'ligne', question: 'Ligne', texte: rl };
  // La définition : simple, double, triple ou quadruple — les blocs de centres reliés par les canaux.
  const rdef = repondreDefinition(tc, c);
  if (rdef) return { id: 'definition', question: 'La définition', texte: rdef };
  // La personnalité et le design : les deux calculs, 88 degrés plus tôt.
  const rper = repondrePersonnalite(tc, c);
  if (rper) return { id: 'personnalite', question: 'Personnalité et design', texte: rper };
  // Les planètes : ce que chacune régit dans une porte, et où elle tombe sur la carte du visiteur.
  const rpl = repondrePlanete(tc, c);
  if (rpl) return { id: 'planete', question: 'Les planètes', texte: rpl };
  // Les couleurs, les tons et les bases d'une ligne, et les variables qui en sortent.
  const rco = repondreCouleur(tc, c);
  if (rco) return { id: 'couleur', question: 'Couleurs, tons et bases', texte: rco };
  // Le bodygraph : ce que montre le dessin de la carte, et ce qu'il montre sur celle du visiteur.
  const rde = repondreDessin(tc, c);
  if (rde) return { id: 'bodygraph', question: 'Le bodygraph', texte: rde };
  // La définition d'une porte (un thème, ses trois états, ses six lignes) — pas une porte numérotée.
  const rpd = repondrePorteDef(tc, c);
  if (rpd) return { id: 'porte-def', question: 'Une porte', texte: rpd };
  // La stratégie : la règle d'action du type (répondre, informer, attendre l'invitation, le cycle lunaire).
  const rstr = repondreStrategie(tc, c);
  if (rstr) return { id: 'strategie', question: 'La stratégie', texte: rstr };
  // Une configuration d'une carte à deux (électromagnétique, compagnonnage, dominance, compromis) ou une notion de la carte du groupe (page liens.html).
  const rlien = repondreLien(tc);
  if (rlien) return { id: 'lien', question: 'Carte à deux et Penta', texte: rlien };
  // La carte composite (carte à deux) : ce que deux cartes réunies dessinent.
  const rdeux = repondreDeux(tc);
  if (rdeux) return { id: 'composite', question: 'La carte à deux', texte: rdeux };
  // ROUTE_PENTA : toute question qui contient « penta » reçoit la réponse Penta (comment fonctionne, comment lire, en design humain…).
  if (/\bpenta\b/.test(tc) && (/\?|comment|lire|fonctionne|marche|quoi|c'?est|explique|definition|defini/.test(tc) || /\bdesign\s+humain\b/.test(tc) || tc.trim().split(/\s+/).length <= 4)) {
    const rp = QUESTIONS.find(x => x.id === 'penta');
    if (rp) return { id: 'penta', question: rp.q, texte: rp.a(c) };
  }
  // Les circuits : les familles de canaux (Connaissance, Centrage, Intégration, Ego, Défense, Logique, Abstrait).
  const rcirc = repondreCircuit(tc, c);
  if (rcirc) return { id: 'circuit', question: 'Les circuits', texte: rcirc };
  // L'aura : ce que chaque type dégage, et celle du visiteur.
  const rau = repondreAura(tc, c);
  if (rau) return { id: 'aura', question: "L'aura", texte: rau };
  // Les questions pratiques : acheter, télécharger, faire calculer sa carte, à quoi ça sert.
  const rpr = repondrePratique(tc, c);
  if (rpr) return { id: 'pratique', question: 'Question pratique', texte: rpr };
  // Le vocabulaire resté sans réponse : mandala, nœuds lunaires, l'assistant lui-même, comptes personnels.
  const rgl = repondreGlossaire(tc, c);
  if (rgl) return { id: 'glossaire', question: 'Vocabulaire', texte: rgl };
  // D'où vient le design humain : son fondateur, sur quoi il s'appuie (avant la sphère, sans effet sur les autres routes).
  const rori = repondreOrigine(tc);
  if (rori) return { id: 'origine', question: "L'origine du design humain", texte: rori };
  // Une sphère des clés génétiques (Life's Work, Vocation…) ou une séquence (Activation, Vénus, Perle).
  const rsp = repondreSphere(tc, c);
  if (rsp) return { id: 'sphere', question: 'Clés génétiques', texte: rsp };
  // Les trois états d'une clé : ombre, don, siddhi.
  const ret = repondreEtat(tc, c);
  if (ret) return { id: 'etat', question: 'Ombre, don, siddhi', texte: ret };
  // La question de base : c'est quoi le design humain.
  const rintro = repondreIntro(tc);
  if (rintro) return { id: 'intro', question: 'Le design humain', texte: rintro };
  // Les questions de nombre : combien de types, de centres, de canaux… (avant le score, où « combien » attire la réponse prix).
  const rnb = repondreNombre(tc);
  if (rnb) return { id: 'nombre', question: 'Les nombres du design humain', texte: rnb };
  // Comment lire sa carte, par où commencer : le mode d'emploi de la lecture, dans l'ordre.
  const rlire = repondreLire(tc, c);
  if (rlire) return { id: 'lire', question: 'Comment lire sa carte', texte: rlire };
  // La signature et le thème (non-soi) d'un type, et les questions de ressenti qui leur correspondent.
  const rsig = repondreSignature(tc, c);
  if (rsig) return { id: 'signature', question: 'La signature et le thème', texte: rsig };
  if (!/mal\s+a\s+la\s+gorge|coeur\s+de\s+(?:cible|metier|activite|gamme|marche|produit)/.test(tc)) {
    for (const [cle, rx] of NOMS_CENTRE) {
      if (!rx.test(tc)) continue;
      // « ma tête tourne, je pense trop » reste une question sur le mental, pas sur le centre Tête.
      if (cle === 'head' && /\b(?:pense|penses|pensent|penser|mental|rumination|rumine|angoiss|dormir|tourne)\b/.test(tc)) continue;
      if (cle === 'heart' && /\bautorite\b/.test(tc)) continue;
      if ((cle === 'spleen' || cle === 'sp') && /\bautorite\b/.test(tc)) continue;
      const parleDuCentre = /\bcentre\b|\b(?:defini|definie|definis|definies|ouvert|ouverte|ouverts|ouvertes)\b|\b(?:c'est quoi|qu'est-ce|c est quoi|qu est ce|signifie|veut dire|explique|sert|fonctionne|marche|role|parle)\b/.test(tc) || /\b(?:mon|ma|mes|ton|ta|son|sa)\b/.test(tc) || tc.trim().length <= 30;
      if (parleDuCentre) { const r = repondreCentre(cle, c); if (r) return { id: 'centre-' + cle, question: CENTRES[cle].nom, texte: r }; }
      break;
    }
  }
  // Un type précis, seulement si la phrase parle du type et non d'autre chose.
  for (const [cle, rx] of NOMS_TYPE) {
    if (!rx.test(tc)) continue;
    const surLeType = /\btype\b|\b(?:c'est quoi|qu'est-ce|c est quoi|qu est ce|signifie|veut dire|explique|reconnait|reconnaitre|definition|defini|definie|fonctionne|marche)\b/.test(tc) || /^(?:pourquoi|comment)\b.*\b(?:je suis|suis-je|on reconnait|reconnaitre)\b/.test(tc) || tc.trim().length <= 25;
    if (surLeType) { const r = repondreType(cle, c); if (r) return { id: 'type-' + cle, question: TYPES[cle].nom, texte: r }; }
    break;
  }
  // Une autorité précise, seulement si la phrase en parle (le mot autorité, ou un message très court).
  if (/\bautorite\b/.test(tc) || tc.trim().length <= 25) {
    for (const [cle, rx] of NOMS_AUTORITE) {
      if (!rx.test(tc)) continue;
      if (cle === 'environnement' && !/\bautorite\b/.test(tc)) continue;
      const r = repondreAutorite(cle, c);
      if (r) return { id: 'autorite-' + cle, question: AUTORITES[cle].nom, texte: r };
      break;
    }
  }
  // Un profil précis : un code valide parmi les douze, et une phrase qui parle bien du profil.
  const mprof = tc.match(/\b([1-6])\s*[\/-]\s*([1-6])\b/);
  if (mprof) {
    const code = mprof[1] + '/' + mprof[2];
    if (PROFILS[code]) {
      const surLeProfil = /\bprofil\b/.test(tc) || tc.trim().length <= 15 || /\b(?:c'est quoi|qu'est-ce|c est quoi|qu est ce|signifie|veut dire|explique|definition|defini|reconnait|etre)\b/.test(tc);
      if (surLeProfil) { const r = repondreProfil(code, c); if (r) return { id: 'profil-' + code, question: 'Profil ' + code, texte: r }; }
    }
  }
  // Une variable précise, si la phrase en parle.
  for (const [cle, rx] of NOMS_VARIABLE) {
    if (!rx.test(tc)) continue;
    const surLaVariable = /\bvariable\b|\bdesign\s+humain\b|\b(?:c'est quoi|qu'est-ce|c est quoi|qu est ce|signifie|veut dire|explique|definition|defini|definie|fonctionne|marche|sert|role)\b/.test(tc) || /\b(?:mon|ma|mes|ton|ta|son|sa)\b/.test(tc) || tc.trim().length <= 25;
    if (surLaVariable) { const r = repondreVariable(cle, c); if (r) return { id: 'variable-' + cle, question: VARIABLES[cle].nom, texte: r }; }
    break;
  }
  // L'autorité en général, quand aucun nom précis n'a été reconnu plus haut.
  if (/\bautorite\b/.test(tc)) { const rgen = repondreAutoriteGenerale(c); if (rgen) return { id: 'autorite', question: "L'autorité", texte: rgen }; }
  let best = null, score = 0;
  for (const it of QUESTIONS) {
    let s = 0;
    for (const w of it.k) {
      const ww = w.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      if (t.indexOf(ww) >= 0) s += ww.length > 5 ? 3 : ww.length > 3 ? 2 : 1;
    }
    if (s > score) { score = s; best = it; }
  }
  if (!best || score < 2) return null;
  return { id: best.id, question: best.q, texte: best.a(c) };
}
