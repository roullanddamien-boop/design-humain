// cles.mjs — les 64 clés génétiques et les onze sphères, pour l'assistant du site.
// Table des 64 (ombre, don, siddhi) et correspondance validée 11/11 sur une carte de référence.
export const CLES = {
 1:['Entropie','Fraîcheur','Beauté'], 2:['Dislocation','Orientation','Unité'],
 3:['Chaos','Innovation','Innocence'], 4:['Intolérance','Compréhension','Pardon'],
 5:['Impatience','Patience','Intemporalité'], 6:['Conflit','Diplomatie','Paix'],
 7:['Division','Guidance','Vertu'], 8:['Médiocrité','Style','Exquisité'],
 9:['Inertie','Détermination','Invincibilité'], 10:['Obsession de soi','Naturel','Être'],
 11:['Obscurité','Idéalisme','Lumière'], 12:['Vanité','Discrimination','Pureté'],
 13:['Discorde','Discernement','Empathie'], 14:['Compromis','Compétence','Abondance'],
 15:['Ennui','Magnétisme','Florescence'], 16:['Indifférence','Polyvalence','Maîtrise'],
 17:['Opinion','Clairvoyance','Omniscience'], 18:['Jugement','Intégrité','Perfection'],
 19:['Codépendance','Sensibilité','Sacrifice'], 20:['Superficialité','Confiance en soi','Présence'],
 21:['Contrôle','Autorité','Bravoure'], 22:['Déshonneur','Bienveillance','Grâce'],
 23:['Complexité','Simplicité','Quintessence'], 24:['Addiction','Invention','Silence'],
 25:['Constriction','Acceptation','Amour universel'], 26:['Orgueil','Habileté','Invisibilité'],
 27:['Égoïsme','Altruisme','Désintéressement'], 28:['Absence de but','Totalité','Immortalité'],
 29:['Tiédeur','Engagement','Dévotion'], 30:['Désir','Légèreté','Ravissement'],
 31:['Arrogance','Leadership','Humilité'], 32:['Échec','Préservation','Vénération'],
 33:['Oubli','Pleine conscience','Révélation'], 34:['Force','Puissance','Majesté'],
 35:['Faim','Aventure','Infinité'], 36:['Turbulence','Humanité','Compassion'],
 37:['Faiblesse','Égalité','Tendresse'], 38:['Lutte','Persévérance','Honneur'],
 39:['Provocation','Dynamisme','Libération'], 40:['Épuisement','Résolution','Volonté divine'],
 41:['Fantasme','Anticipation','Émanation'], 42:['Attente','Détachement','Célébration'],
 43:['Surdité','Perception','Épiphanie'], 44:['Interférence','Collaboration','Synarchie'],
 45:['Domination','Synergie','Communion'], 46:['Sérieux','Plaisir','Extase'],
 47:['Oppression','Transmutation','Transfiguration'], 48:['Insuffisance','Ingéniosité','Sagesse'],
 49:['Réaction','Révolution','Renaissance'], 50:['Corruption','Équilibre','Harmonie'],
 51:['Agitation','Initiative','Éveil'], 52:['Stress','Retenue','Immobilité'],
 53:['Immaturité','Expansion','Surabondance'], 54:['Avidité','Aspiration','Ascension'],
 55:['Victimisation','Liberté','Liberté'], 56:['Distraction','Enrichissement','Intoxication'],
 57:['Malaise','Intuition','Clarté'], 58:['Insatisfaction','Vitalité','Béatitude'],
 59:['Malhonnêteté','Intimité','Transparence'], 60:['Limitation','Réalisme','Justice'],
 61:['Psychose','Inspiration','Sainteté'], 62:['Intellect','Précision','Impeccabilité'],
 63:['Doute','Investigation','Vérité'], 64:['Confusion','Imagination','Illumination']
};

export const SPHERES = [
  ['Life\'s Work','Sun','personality','Activation','ce que tu es là pour faire, donc ce que tu vends'],
  ['Évolution','Earth','personality','Activation','ce que ça te coûte quand tu t\'en éloignes'],
  ['Rayonnement','Sun','design','Activation','ce que les gens ressentent avant que tu parles'],
  ['But','Earth','design','Activation','la raison qui tient dans le temps'],
  ['Attraction','Moon','design','Vénus','ce qui t\'attire, clients compris'],
  ['IQ','Venus','personality','Vénus','ta façon de penser le marché'],
  ['EQ','Mars','personality','Vénus','ta façon de toucher les gens'],
  ['SQ','Venus','design','Vénus','ton champ relationnel'],
  ['Vocation','Mars','design','Perle','ta contribution concrète'],
  ['Culture','Jupiter','design','Perle','l\'environnement où tu travailles juste'],
  ['Perle','Jupiter','personality','Perle','ce que tu laisses']
];

// Onze sphères : Life's Work, Évolution, Rayonnement, But (Activation) ; Attraction, IQ, EQ, SQ (Vénus) ; Vocation, Culture, Perle (Perle).
export function clesDe(c){
  return SPHERES.map(([sphere, planet, voie, sequence]) => {
    const a = (c[voie] || {})[planet];
    if (!a || !a.gate) return null;
    const t = CLES[a.gate] || ['', '', ''];
    return { sphere, sequence, gate: a.gate, line: a.line, ombre: t[0], don: t[1], siddhi: t[2] };
  }).filter(Boolean);
}
