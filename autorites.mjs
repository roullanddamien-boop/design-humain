// autorites.mjs — les sept autorités pour l'assistant de lecture du site.
// Mêmes phrases que la page autorites.html : une réponse et la page ne peuvent pas se contredire.
export const AUTORITES = {
  'sacrale': {
    nom: 'L’autorité sacrale',
    pour: 'Les Générateurs et Générateurs Manifesteurs.',
    temps: 'Dans l’instant, et seulement dans l’instant.',
    comment: 'La réponse vient du ventre, avant les mots : un son, un « mm-hmm » ou un « uh-uh », une poussée ou un recul. Ce n’est pas une opinion, c’est une réaction physique à ce qui est proposé.',
    quotidien: 'Tu ne peux pas décider d’une chose qui n’est pas encore là. Une offre, une demande, un vrai choix : la réponse arrive tout de suite, ou elle n’arrive pas.',
    erreur: 'Décider avec la tête parce que la réponse du ventre est gênante, puis chercher des arguments pour se justifier. Et répondre à des questions hypothétiques : le sacré ne répond qu’au concret.',
    question: 'Est-ce que mon ventre a répondu, ou est-ce que je suis en train de me convaincre ?'
  },
  'emotionnelle': {
    nom: 'L’autorité émotionnelle',
    pour: 'Toute personne dont le plexus solaire est défini.',
    temps: 'Sur une vague : des heures, des jours, parfois plus.',
    comment: 'L’émotion monte et descend : la vérité n’est jamais au sommet ni au creux de la vague, mais dans la moyenne. Tu ne décides pas dans l’excitation, tu ne décides pas dans l’abattement.',
    quotidien: 'Tu as besoin de traverser au moins un cycle avant de trancher. Dire « je te réponds demain » protège ta décision et ta parole.',
    erreur: 'Prendre une décision au pic d’enthousiasme, ou sous le coup d’une contrariété, puis devoir revenir dessus. C’est l’autorité la plus lente, et la plus sûre quand on lui laisse le temps.',
    question: 'Est-ce que j’ai laissé la vague passer, ou est-ce que je décide au sommet ?'
  },
  'splenique': {
    nom: 'L’autorité splénique',
    pour: 'Toute personne dont la rate est définie, avec une gorge définie.',
    temps: 'Dans l’instant, une seule fois.',
    comment: 'L’intuition parle une fois, à voix basse, sans insister. C’est un signal de survie, pas un raisonnement : il dit oui ou non maintenant, et il ne revient pas.',
    quotidien: 'Tu décides vite et tu ne reviens pas. Le silence, la paix, l’absence d’alerte sont aussi des réponses.',
    erreur: 'Demander l’avis de dix personnes pour se rassurer : l’intuition s’est tue et tu décides avec la peur des autres. Et revenir sur une décision splénique la rend souvent mauvaise.',
    question: 'Qu’est-ce que j’ai senti la première fois, avant de réfléchir ?'
  },
  'ego': {
    nom: 'L’autorité de l’ego',
    pour: 'Les personnes dont le cœur est défini et qui n’ont ni plexus solaire ni rate définis.',
    temps: 'Le temps de vérifier ce que tu veux vraiment.',
    comment: 'La décision se prend sur une seule question : est-ce que je le veux ? La volonté est là ou elle n’est pas. Si tu dois te convaincre, la réponse est non.',
    quotidien: 'Tu t’engages quand tu veux, et tu tiens. Promettre pour faire plaisir est la façon la plus rapide de perdre ta crédibilité.',
    erreur: 'Dire oui pour prouver sa valeur, puis tenir une promesse qui n’était pas la sienne. Et confondre « je peux » avec « je veux ».',
    question: 'Est-ce que je le veux, oui ou non ?'
  },
  'auto-projetee': {
    nom: 'L’autorité auto-projetée',
    pour: 'Les personnes dont le G est défini, sans autorité intérieure (ni sacré, ni plexus solaire, ni rate, ni ego).',
    temps: 'Le temps de s’entendre parler.',
    comment: 'Tu ne sais pas ce que tu penses avant de le dire. La parole n’explique pas ta décision : elle la révèle. Ce n’est donc pas un avis qu’il te faut, c’est une oreille.',
    quotidien: 'Parle à quelqu’un qui écoute sans conseiller, et écoute-toi. La phrase juste sort souvent au milieu d’une autre.',
    erreur: 'Demander « qu’est-ce que tu ferais à ma place ? » : tu récupères la décision de l’autre. Et prendre une décision dans le silence, sans l’avoir entendue.',
    question: 'Qu’est-ce que j’ai entendu dire quand j’ai parlé ?'
  },
  'environnement': {
    nom: 'L’autorité de l’environnement',
    pour: 'Les Projecteurs qui n’ont aucune autorité intérieure, et les personnes dont le G n’est pas défini.',
    temps: 'Le temps d’un test : deux semaines dans le lieu, pas une soirée.',
    comment: 'La décision ne vient pas de l’intérieur mais du lieu : une maison, un bureau, une ville, un groupe. Tu ne peux pas la prendre sans y être. C’est aussi la façon dont beaucoup de Projecteurs mentaux décident : par la parole et par le lieu.',
    quotidien: 'Teste avant de t’engager : deux semaines dans l’appartement, une journée dans les locaux, une semaine dans la ville. Ton corps répond au lieu avant ta tête.',
    erreur: 'Décider sur un plan, une photo ou une visite d’une heure. Et rester dans un lieu qui ne te va pas en espérant que ça change.',
    question: 'Est-ce que je me sens mieux dans ce lieu, ou est-ce que je m’y habitue ?'
  },
  'lunaire': {
    nom: 'L’autorité lunaire',
    pour: 'Les Réflecteurs.',
    temps: 'Un cycle lunaire complet, environ vingt-huit jours.',
    comment: 'Tu échantillonnes : chaque jour, ton regard change avec la Lune et avec les gens. La décision juste est celle qui reste stable après le cycle, pas celle qui paraît évidente le premier soir.',
    quotidien: 'Tu ne peux pas décider vite, et ce n’est pas un défaut : c’est ta façon de décider juste. Les grandes décisions se prennent sur un mois, les petites peuvent attendre.',
    erreur: 'Décider en une soirée pour sortir d’un inconfort, ou pour répondre à une pression. La déception arrive toujours quand on a court-circuité le cycle.',
    question: 'Est-ce que ça tient encore après un cycle, ou est-ce que c’était l’humeur du jour ?'
  }
};
