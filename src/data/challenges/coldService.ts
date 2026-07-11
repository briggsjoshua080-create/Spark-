import type { Challenge } from '../types'

/** Cold-approach openers — Staff / Service. Friendly, never flirtatious. */
export const coldService: Challenge[] = [
  {
    id: 'ca-sta-01',
    tier: 2,
    category: 'coldService',
    text: {
      en: 'What’s your name? I’m [name].',
      de: 'Wie heißt du? Ich bin [Name].',
      fr: 'C’est quoi, ton prénom ? Moi, c’est [prénom].',
    },
    tip: {
      en: 'Names turn transactions into greetings. Use theirs next visit — that’s when you become a regular.',
      de: 'Namen machen aus Transaktionen Begegnungen. Nutze ihn beim nächsten Besuch – dann wirst du Stammgast.',
      fr: 'Les prénoms transforment une transaction en rencontre. Ressers le sien à la prochaine visite — c’est là que tu deviens un habitué.',
    },
  },
  {
    id: 'ca-sta-02',
    tier: 2,
    category: 'coldService',
    text: {
      en: 'How do you pronounce your name?',
      de: 'Wie spricht man deinen Namen richtig aus?',
      fr: 'Comment on prononce ton prénom ?',
    },
    tip: {
      en: 'Caring about getting a name right is rare, respectful, and always remembered.',
      de: 'Sich um die richtige Aussprache zu bemühen ist selten, respektvoll – und bleibt in Erinnerung.',
      fr: 'Se soucier de bien prononcer un prénom est rare, respectueux — et on s’en souvient toujours.',
    },
  },
  {
    id: 'ca-sta-03',
    tier: 2,
    category: 'coldService',
    setting: 'cafe',
    text: {
      en: 'That was an amazing [drink]! Thanks for making it — I really enjoyed it.',
      de: 'Das war ein großartiges [Getränk]! Danke dir – ich hab es richtig genossen.',
      fr: 'Cette [boisson] était excellente ! Merci de l’avoir préparée — un vrai régal.',
    },
    tip: {
      en: 'Compliment the craft, not the person’s looks — skill praise is always safe and always lands.',
      de: 'Lob das Handwerk, nicht das Aussehen – Anerkennung fürs Können ist immer sicher und kommt immer an.',
      fr: 'Complimente le savoir-faire, pas le physique — l’éloge du talent est toujours juste et fait toujours plaisir.',
    },
  },
  {
    id: 'ca-sta-04',
    tier: 2,
    category: 'coldService',
    setting: 'cafe',
    text: {
      en: 'What’s your favorite drink on the menu?',
      de: 'Was ist dein Lieblingsgetränk auf der Karte?',
      fr: 'C’est quoi, ta boisson préférée sur la carte ?',
    },
    tip: {
      en: 'You’re asking their opinion, not just their service — that tiny shift makes people light up.',
      de: 'Du fragst nach ihrer Meinung, nicht nur nach ihrem Service – dieser kleine Unterschied lässt Menschen aufblühen.',
      fr: 'Tu demandes un avis, pas seulement un service — ce petit décalage illumine les gens.',
    },
  },
  {
    id: 'ca-sta-05',
    tier: 2,
    category: 'coldService',
    text: {
      en: 'What would you recommend?',
      de: 'Was würdest du empfehlen?',
      fr: 'Qu’est-ce que tu me conseilles ?',
    },
    tip: {
      en: 'Trusting someone’s taste is a quiet compliment. Order what they say and report back.',
      de: 'Jemandes Geschmack zu vertrauen ist ein leises Kompliment. Bestell die Empfehlung – und gib Rückmeldung.',
      fr: 'Faire confiance au goût de quelqu’un est un compliment discret. Prends sa suggestion — et donne des nouvelles.',
    },
  },
  {
    id: 'ca-sta-06',
    tier: 2,
    category: 'coldService',
    text: {
      en: 'How’s your shift going?',
      de: 'Wie läuft deine Schicht?',
      fr: 'Il se passe bien, ton service ?',
    },
    tip: {
      en: 'Most customers see a function, not a person. This question flips that in four words.',
      de: 'Die meisten Gäste sehen eine Funktion, keinen Menschen. Diese Frage dreht das um – in vier Worten.',
      fr: 'La plupart des clients voient une fonction, pas une personne. Cette question inverse ça en quelques mots.',
    },
  },
  {
    id: 'ca-sta-07',
    tier: 2,
    category: 'coldService',
    text: {
      en: 'Is it always this busy at this time?',
      de: 'Ist um diese Uhrzeit immer so viel los?',
      fr: 'C’est toujours aussi plein à cette heure-ci ?',
    },
    tip: {
      en: 'Easy shop talk they can answer on autopilot — perfect when they’re mid-rush.',
      de: 'Leichter Laden-Talk, der sich nebenbei beantworten lässt – perfekt mitten im Trubel.',
      fr: 'Une question facile sur la boutique, à répondre en pilote automatique — parfaite en plein rush.',
    },
  },
  {
    id: 'ca-sta-08',
    tier: 2,
    category: 'coldService',
    text: {
      en: 'Thanks so much for your help — I really appreciate it.',
      de: 'Vielen Dank für deine Hilfe – das weiß ich wirklich zu schätzen.',
      fr: 'Merci beaucoup pour ton aide — j’apprécie vraiment.',
    },
    tip: {
      en: 'Specific, unhurried thanks is rarer than you think. Kindness is the whole game with staff.',
      de: 'Echter, unhektischer Dank ist seltener, als du denkst. Bei Personal ist Freundlichkeit das ganze Spiel.',
      fr: 'Un merci sincère et posé est plus rare qu’on ne le croit. Avec le personnel, la gentillesse est tout le jeu.',
    },
  },
  {
    id: 'ca-sta-09',
    tier: 2,
    category: 'coldService',
    text: {
      en: 'You’re really good at this — how long have you worked here?',
      de: 'Du bist richtig gut darin – wie lange arbeitest du schon hier?',
      fr: 'Tu gères vraiment bien — ça fait longtemps que tu travailles ici ?',
    },
    tip: {
      en: 'Skill noticed plus mild curiosity — friendly, never flirty, exactly right for someone at work.',
      de: 'Können bemerken plus milde Neugier – freundlich, nie flirty. Genau richtig für jemanden bei der Arbeit.',
      fr: 'Un talent remarqué plus une curiosité légère — amical, jamais dragueur. Exactement ce qu’il faut au travail.',
    },
  },
  {
    id: 'ca-sta-10',
    tier: 2,
    category: 'coldService',
    text: {
      en: 'Which of these would you pick?',
      de: 'Welches davon würdest du nehmen?',
      fr: 'Lequel tu choisirais, toi ?',
    },
    tip: {
      en: 'Small decisions are fun to weigh in on — and their pick gives you a follow-up for free.',
      de: 'Bei kleinen Entscheidungen hilft jeder gern – und die Wahl liefert dir die Anschlussfrage gratis.',
      fr: 'Donner son avis sur un petit choix est amusant — et la réponse t’offre la relance gratuitement.',
    },
  },
  {
    id: 'ca-sta-11',
    tier: 2,
    category: 'coldService',
    text: {
      en: 'Have a great rest of your shift!',
      de: 'Ich wünsch dir noch eine entspannte Schicht!',
      fr: 'Bon courage pour la fin de ton service !',
    },
    tip: {
      en: 'A warm exit line costs nothing and gets remembered. Next visit starts from friendly ground.',
      de: 'Ein warmer Abschiedsgruß kostet nichts und bleibt hängen. Der nächste Besuch startet auf freundlichem Boden.',
      fr: 'Une sortie chaleureuse ne coûte rien et reste en mémoire. La prochaine visite partira d’un terrain ami.',
    },
  },
]
