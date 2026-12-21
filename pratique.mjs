// pratique.mjs — les questions pratiques du visiteur sur cette page : acheter, recevoir ses fichiers, faire calculer sa carte, et à quoi tout cela sert.
// Réponses écrites d'après la page elle-même (boutons de commande, FAQ, mentions légales). Aucune promesse au-delà de ce qui y est écrit.

const ACHAT = /\b(?:comment|ou)\s+(?:je\s+)?(?:peux\s+|pourrais\s+|pourrai\s+)?(?:acheter|commander|payer)\b|\b(?:acheter|commander)\s+(?:le\s+|un\s+|ton\s+)?(?:guide|manuel|pack|document)\b|\bje\s+(?:veux|souhaite|voudrais)\s+(?:acheter|commander)\b|\blien\s+de\s+paiement\b|\b(?:comment|ou)\s+(?:regler|payer)\b|\bpayer\s+(?:en\s+ligne|par\s+carte)\b/;
const QUOI_ACHAT = "Deux documents sont en vente sur cette page : le guide de ta carte, 47 €, et le manuel business, 77 €. Le bouton « Commander » ouvre un formulaire : nom, e-mail, date, heure et lieu de naissance — ils servent à écrire le document pour ta carte. Tu passes ensuite au paiement sécurisé par Stripe, puis tu reçois le PDF par e-mail à l'adresse indiquée, prêt à imprimer. Paiement unique, pas d'abonnement. Droit de rétractation : quatorze jours. Une question avant d'acheter : roulland.damien@gmail.com.";

const TELECHARGER = /\b(?:telecharger|telecharge|telechargement)\b|\b(?:comment|ou)\s+(?:recuperer|obtenir|recevoir)\b|\b(?:recevoir|recois[- ]je|recu|recus)\s+(?:ma\s+carte|mon\s+livret|le\s+guide|mon\s+guide|mon\s+manuel|mon\s+pdf|mon\s+pack|mes\s+documents)\b|\b(?:rien|pas)\s+(?:recu|arrive|recois)\b|\b(?:pas|toujours)\s+rien\b/;
function quoiTelecharger(q) {
  if (/\b(?:guide|manuel|pack|pdf)\b/.test(q)) return "Le guide et le manuel ne se téléchargent pas depuis cette page : ils arrivent par e-mail, à l'adresse indiquée dans le formulaire, après le paiement. Si tu as payé et que rien n'arrive, écris à roulland.damien@gmail.com en donnant ton nom et la date de commande.";
  return "Ta carte et ton livret de quatre pages se téléchargent directement ici : calcule ta carte, laisse ton e-mail et coche la case de consentement ; les boutons de téléchargement apparaissent alors. Tu peux ouvrir le livret ou l'enregistrer, et imprimer la carte en A4.";
}

const CALCULER = /\b(?:calculer|calcule|calcules|faire)\s+(?:ma\s+carte|mon\s+theme|mon\s+design|mon\s+bodygraph)\b|\btu\s+peux\s+(?:me\s+)?calculer\b|\b(?:ou|comment)\s+(?:calculer|faire)\s+(?:ma\s+)?carte\b|\bje\s+veux\s+(?:ma\s+)?carte\b|\bpeux[- ]tu\s+calculer\b/;
const QUOI_CALCULER = "Oui : le calculateur est en haut de cette page. Il demande un prénom, ta date de naissance, ton heure et ton lieu de naissance. Le calcul se fait entièrement dans ton navigateur : rien ne quitte ton appareil tant que tu ne laisses pas ton e-mail. Tu obtiens ta carte, tu peux la télécharger, et moi je réponds ensuite sur ta carte : type, autorité, profil, centres, canaux, portes. Si tu n'as pas ton heure exacte, demande-moi « Et si je ne connais pas mon heure de naissance ? ».";

const UTILITE = /\b(?:ca|ca\s+te|ca\s+nous)?\s* sert\s+a\s+quoi\b|\ba\s+quoi\s+(?:ca\s+)?sert\b|\bca\s+m'?apporte\s+quoi\b|\bqu'?est[- ]ce\s+que\s+ca\s+m'?apporte\b|\ba\s+quoi\s+bon\b|\bpourquoi\s+faire\b|\bc'?est\s+a\s+quoi\s+ca\s+sert\b/;
const OBJET_PRECIS = /\b(?:centre|canal|porte|profil|type|autorite|variable|croix|ligne|sacral|splenique|plexus|rate|mental|gorge|coeur|sphere|spheres|sequence|gene\s*keys?)\b/;
const QUOI_UTILITE = "À connaître ton fonctionnement : ton type dit comment tu agis, ton autorité comment tu décides, ton profil comment tu apprends, tes centres ce qui est stable ou influençable, tes canaux ce que tu peux tenir sans effort, tes portes tes talents et tes points de vigilance. Concrètement, ça sert à arrêter de te forcer là où tu n'es pas fait, à dire non au bon moment et à choisir les bons clients et la bonne façon de travailler. Ça ne prédit pas l'avenir : c'est une carte de fonctionnement.";

export function repondrePratique(tc, c) {
  const q = tc.trim();
  if (UTILITE.test(q) && !OBJET_PRECIS.test(q)) return QUOI_UTILITE;
  if (ACHAT.test(q)) return QUOI_ACHAT;
  if (TELECHARGER.test(q)) return quoiTelecharger(q);
  if (CALCULER.test(q)) return QUOI_CALCULER;
  return null;
}
