// types.mjs — les cinq types pour l'assistant de lecture du site.
// Mêmes phrases que la page types.html : une réponse et la page ne peuvent pas se contredire.
export const TYPES = {
  'generateur': {
    nom: 'Générateur',
    part: '37 %',
    strategie: 'Répondre. Tu ne démarres pas de zéro, tu réagis à ce qui se présente.',
    signature: 'la satisfaction',
    nonSoi: 'la frustration',
    reconnait: 'un moteur défini qui tourne quand la demande est là, et un sacré défini dans la très grande majorité des cas',
    travail: 'Les missions où la demande existe déjà : un besoin identifié, des clients qui attendent, une équipe qui manque de bras. Ce qui se teste avant de s’engager vaut mieux qu’un poste promis.',
    erreur: 'Dire oui par politesse, puis s’épuiser. Ou l’inverse : se lancer en solo sur une idée que personne n’a demandée.',
    question: 'Est-ce que ça me donne envie de répondre oui ?'
  },
  'generateur-manifesteur': {
    nom: 'Générateur Manifesteur',
    part: '33 %',
    strategie: 'Répondre, puis informer avant d’agir.',
    signature: 'la satisfaction',
    nonSoi: 'la frustration, et parfois la colère',
    reconnait: 'un moteur relié à la gorge : la réponse vient vite, et l’action suit presque aussitôt',
    travail: 'Les rôles qui laissent avancer vite, avec de l’autonomie, à condition de dire où tu vas. Le duo « je décide et je préviens » fonctionne mieux que « je demande la permission ».',
    erreur: 'Foncer sans prévenir. Ce n’est pas l’action qui crée la résistance, c’est le silence qui l’a précédée.',
    question: 'À qui dois-je dire que je le fais ?'
  },
  'manifesteur': {
    nom: 'Manifesteur',
    part: '9 %',
    strategie: 'Informer avant d’agir.',
    signature: 'la paix',
    nonSoi: 'la colère',
    reconnait: 'un moteur relié à la gorge sans passer par le sacré : tu inities, tu ouvres la voie',
    travail: 'Lancer, créer, ouvrir des marchés. La continuité demande des partenaires : sans eux, un Manifesteur s’épuise à tout porter.',
    erreur: 'Agir sans informer. Les autres ne suivent pas par manque d’envie, mais parce qu’ils apprennent les choses après coup.',
    question: 'Qui a besoin de savoir avant que je commence ?'
  },
  'projecteur': {
    nom: 'Projecteur',
    part: '20 %',
    strategie: 'Attendre l’invitation, au sens de la reconnaissance.',
    signature: 'le succès',
    nonSoi: 'l’amertume',
    reconnait: 'aucun moteur défini : l’énergie n’est pas là en continu, elle arrive quand la reconnaissance est là',
    travail: 'Conseil, diagnostic, guidage, formation : les endroits où ton regard sert. Ce qui compte n’est pas de proposer, mais d’être reconnu avant de proposer. Et le repos n’est pas une récompense, c’est une condition.',
    erreur: 'Pousser, se rendre indispensable, enchaîner sans pause. L’amertume arrive toujours par là.',
    question: 'Est-ce qu’on me demande mon avis, ou est-ce que je le donne sans qu’on me le demande ?'
  },
  'reflecteur': {
    nom: 'Réflecteur',
    part: '1 %',
    strategie: 'Attendre un cycle lunaire, environ vingt-huit jours, pour les décisions qui comptent.',
    signature: 'la surprise',
    nonSoi: 'la déception',
    reconnait: 'aucun centre défini dans la plupart des cas : l’humeur et l’énergie suivent l’entourage, et changent avec lui',
    travail: 'Les milieux stables et sains, où tu joues le rôle du miroir : tu dis ce que le groupe ne voit pas de lui-même. Un environnement agité t’agite ; ce n’est pas un défaut de caractère, c’est ta façon de fonctionner.',
    erreur: 'Décider vite pour faire plaisir, ou pour sortir d’une situation inconfortable. Le recul d’un cycle paraît long, il coûte moins cher qu’un mauvais choix.',
    question: 'Est-ce que ça me surprend dans le bon sens, une fois le cycle passé ?'
  }
};
