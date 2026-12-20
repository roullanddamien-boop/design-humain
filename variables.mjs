// variables.mjs — les six variables pour l'assistant de lecture du site.
// Mêmes phrases que la page variables.html : une réponse et la page ne peuvent pas se contredire.
export const VARIABLES = {
  determination: {
    nom: 'La détermination',
    definition: 'Comment tu manges, et plus largement comment tu prends ce qui te fait du bien.',
    detail: 'Appelée aussi PHS dans la littérature du design humain, la détermination décrit la façon dont ton corps choisit sa nourriture et la digère. Elle ne parle pas de régime : elle parle de conditions. Le même repas, pris debout devant un écran ou assis dans le calme, ne coûte pas la même énergie.',
    valeurs: {
      'Appétit': 'Manger quand la faim est vraiment là, assis, dans un endroit calme. La quantité se règle d’elle-même.',
      'Goût': 'Choisir par ce qui a du goût, goûter avant de se servir. Ce qui plaît se digère mieux.',
      'Soif': 'Boire en mangeant, et préférer ce qui contient de l’eau. Le repas sec pèse.',
      'Toucher': 'Manger avec les mains quand c’est possible, sentir la texture avant d’avaler.',
      'Son': 'Manger dans un lieu animé, avec de la musique ou de la conversation.',
      'Lumière': 'Manger près d’une fenêtre, dehors quand le temps le permet.'
    },
    question: 'Où et comment manges-tu les jours où l’après-midi se passe bien ?'
  },
  cognition: {
    nom: 'La cognition',
    definition: 'Par quel sens l’information entre chez toi, et par lequel elle se vérifie.',
    detail: 'La cognition décrit ton mode de perception. Ce n’est pas une préférence esthétique : c’est le canal par lequel une information devient crédible pour toi. On peut te présenter la meilleure preuve du monde par un autre canal, tu resteras sceptique.',
    valeurs: {
      'Odorat': 'Tu sens une pièce, un papier, une personne, avant de te fier à ce qu’on t’en dit.',
      'Goût': 'Tu vérifies en goûtant : une idée, un projet, une proposition. Il faut que ça ait du goût.',
      'Vision extérieure': 'Tu as besoin de voir : un schéma, des chiffres, une image, une démonstration.',
      'Vision intérieure': 'Les images viennent quand tu laisses un peu de vide : marcher, conduire, ne rien faire.',
      'Sentiments': 'Tu lis l’ambiance d’une réunion avant d’entendre les arguments.',
      'Toucher': 'Tu comprends en faisant, en manipulant, en testant de la main.'
    },
    question: 'Par quel sens as-tu compris la dernière fois que tu as changé d’avis ?'
  },
  environnement: {
    nom: 'L’environnement',
    definition: 'Le lieu où ton corps fonctionne le mieux. Ce n’est pas un décor, c’est un réglage.',
    detail: 'L’environnement ne dit pas où tu aimes être : il dit où ton corps travaille juste. Beaucoup de gens confondent le lieu qu’ils trouvent beau et le lieu où ils sont clairs. Les deux coïncident rarement.',
    valeurs: {
      'Grottes': 'Un lieu abrité, fermé, un peu retiré, où personne ne passe derrière ton dos.',
      'Marchés': 'Du monde, du mouvement, du bruit, des échanges permanents.',
      'Cuisines': 'Le lieu où l’on prépare : l’atelier, la grande table, l’endroit où l’on fait ensemble.',
      'Montagnes': 'La hauteur, la vue large, l’air, un peu à l’écart du flux.',
      'Vallées': 'Un lieu bas et entouré, où l’on se sent tenu plutôt qu’exposé.',
      'Rivages': 'La limite : l’eau, l’horizon, l’endroit où l’on voit loin sans être dedans.'
    },
    question: 'Dans quel lieu as-tu travaillé le plus facilement cette année ?'
  },
  perspective: {
    nom: 'La perspective',
    definition: 'La façon dont tu regardes ta vie et le monde, à distance.',
    detail: 'La perspective est l’angle depuis lequel tu observes. Elle explique pourquoi deux personnes, devant la même situation, ne parlent pas de la même chose : l’une voit le risque, l’autre voit ce qui pourrait être, une troisième demande qui décide.',
    valeurs: {
      'Survie': 'Tu regardes d’abord ce qui menace et ce qui protège.',
      'Possibilité': 'Tu vois ce qui pourrait être avant de voir ce qui est.',
      'Pouvoir': 'Tu regardes qui décide, comment, et à qui profite la décision.',
      'Vouloir': 'Tu regardes ce que tu veux, et ce que les autres veulent en même temps.',
      'Probabilité': 'Tu pèses les chances, tu calcules, tu compares.',
      'Personnel': 'Tu ramènes tout à ton expérience : ce que tu as vécu fait foi.'
    },
    question: 'Sur quoi portes-tu ton attention en premier, dans une situation nouvelle ?'
  },
  motivation: {
    nom: 'La motivation',
    definition: 'Ce qui te met en mouvement, ce que tu cherches sans le dire.',
    detail: 'La motivation n’est pas un objectif : c’est le moteur discret derrière l’objectif. Elle se repère dans ce que tu proposes en premier, dans la question que tu poses avant les autres, et dans ce qui te déçoit quand personne ne le remarque.',
    valeurs: {
      'Peur': 'Tu vérifies ce qui peut mal tourner, et tu prépares.',
      'Espoir': 'Tu cherches ce qui peut sauver la situation, même quand rien ne l’annonce.',
      'Désir': 'Tu cherches ce qui te plaît, sans détour.',
      'Besoin': 'Tu repères ce qui manque, et tu veux combler.',
      'Culpabilité': 'Tu cherches ce que tu dois réparer, et à qui tu dois quelque chose.',
      'Innocence': 'Tu veux rester propre, sans dette envers personne.'
    },
    question: 'Qu’est-ce que tu cherches à obtenir, au fond, dans ta dernière proposition ?'
  },
  sens: {
    nom: 'Le sens',
    definition: 'Ce que ta vie cherche à accomplir, ce qui donne de la cohérence à tes choix.',
    detail: 'Le sens est la variable la plus lente à observer, parce qu’elle se confond avec les circonstances. Elle apparaît dans ce que tu continues à faire quand plus personne ne te le demande.',
    valeurs: {
      'Sécurité': 'Tu cherches ce qui tient : une base, un contrat, une réputation.',
      'Incertitude': 'Tu avances sans garantie, et c’est dans le flou que tu es le plus juste.',
      'Action': 'Tu cherches à faire, à passer au geste, à avancer.',
      'Méditation': 'Tu cherches le calme, le retrait, le temps long.',
      'Jugement': 'Tu cherches ce qui est juste, et tu tranches.',
      'Acceptation': 'Tu cherches à accueillir ce qui est là, sans le corriger.'
    },
    question: 'Qu’est-ce que tu as continué à faire alors que plus personne ne te le demandait ?'
  }
};
