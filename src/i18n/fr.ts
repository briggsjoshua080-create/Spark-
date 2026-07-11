import type { Dict } from './en'

export const fr: Dict = {
  common: {
    appName: 'Spark',
    continue: 'Continuer',
    cancel: 'Annuler',
    close: 'Fermer',
    back: 'Retour',
    tier: 'Niveau',
    xp: 'XP',
    day: 'jour',
    days: 'jours',
    locked: 'Verrouillé',
  },
  tabs: {
    deck: 'Cartes',
    library: 'Bibliothèque',
    progress: 'Progrès',
    you: 'Toi',
  },
  deck: {
    challengesLeft: (n: number) =>
      n === 1 ? '1 carte dans cette manche' : `${n} cartes dans cette manche`,
    accept: 'Je le fais',
    notNow: 'Plus tard',
    swipeHint: 'Glisse à droite pour accepter · à gauche pour plus tard',
    emptyTitle: 'Paquet terminé',
    emptyBody:
      'Tu as parcouru toutes les cartes accessibles pour le moment. Reviens demain — ou rejoue un de tes défis préférés.',
    reshuffle: 'Remélanger le paquet',
    emptyFilterTitle: 'Aucune carte ici',
    emptyFilterBody:
      'Tu as parcouru toutes les cartes de cette catégorie pour le moment. Essaie-en une autre — ou reviens demain.',
    categories: {
      all: 'Tous',
      attractive: 'Personne attirante',
      stranger: 'Inconnus',
      friends: 'Amis & famille',
      service: 'Serveur / Service',
      colleague: 'Collègues',
      coldRomantic: 'Ouverture · Flirt',
      coldStranger: 'Ouverture · Inconnus',
      coldService: 'Ouverture · Personnel',
      coldFriends: 'Ouverture · Amis',
      coldFamily: 'Ouverture · Famille',
    },
    tipLabel: 'Pourquoi ça marche',
    xpLabel: (xp: number) => `+${xp} XP`,
    nextTierAt: (xp: number) => `Niveau suivant à ${xp} XP`,
    maxTier: 'Niveau maximum atteint',
  },
  timer: {
    title: 'Ton moment, c’est maintenant',
    subtitle: 'Cinq minutes. Un petit acte de courage. C’est toi qui choisis l’instant.',
    done: 'C’est fait',
    skip: 'Pas cette fois',
    expired: 'Temps écoulé — mais la porte reste ouverte. Tu t’es lancé ?',
    left: 'restantes',
  },
  completion: {
    doneTitle: 'Tu l’as fait.',
    doneSub: 'Il fallait du vrai courage — et tu l’as trouvé.',
    skipTitle: 'Ce n’est pas grave.',
    skipSub:
      'Passer son tour est une information, pas un échec. La carte reviendra quand tu seras prêt.',
    noteLabel: 'Comment ça s’est passé ? (rien que pour toi)',
    notePlaceholder: 'Une phrase ou deux — ce qui s’est passé, ce que tu as ressenti…',
    askCoach: 'Demander l’avis du coach',
    continueBtn: 'Continuer',
    levelUpTitle: 'Niveau débloqué',
    levelUpBody: (tier: string) =>
      `Bienvenue dans « ${tier} ». De nouveaux défis t’attendent.`,
    badgeEarned: 'Badge obtenu',
  },
  coach: {
    title: 'Coach',
    thinking: 'Ton coach réfléchit…',
    error: 'Le coach est injoignable pour l’instant — voici une pensée à garder :',
    offlineFallbacks: [
      'Ce que tu viens de faire compte plus que ce que tu as ressenti. Chaque répétition affaiblit un peu la peur — sois fier de la tentative elle-même.',
      'Compare ce qui s’est réellement passé à ce que ta peur avait prédit. C’est dans cet écart que grandit ta confiance.',
      'Le courage n’est pas l’absence de trac — c’est agir avec lui. Tu viens de prouver que tu en es capable.',
    ],
  },
  library: {
    title: 'Bibliothèque',
    subtitle: 'Petits guides pour de vraies conversations. Touche pour lire.',
  },
  progress: {
    title: 'Tes progrès',
    streak: 'Série',
    bestStreak: 'Record',
    completed: 'Réussis',
    activity: '4 dernières semaines',
    tiers: 'Ton ascension',
    badges: 'Badges',
    empty: 'Ton premier défi réussi illuminera cet écran.',
    xpTotal: 'XP total',
  },
  onboarding: {
    skip: 'Passer',
    start: 'Commencer',
    next: 'Suivant',
    slides: {
      welcomeTitle: 'De petits actes de courage.',
      welcomeBody:
        'Spark t’aide à oser aborder les personnes qui t’attirent — un petit défi réel à la fois. Pas de phrases toutes faites, pas de trucs. Juste de la pratique.',
      howTitle: 'Glisse. Agis. Grandis.',
      howBody:
        'Choisis une carte, prends cinq minutes et fais une petite chose courageuse. Chaque défi réussi rapporte des XP et débloque des niveaux plus exigeants — du contact visuel jusqu’à l’invitation.',
      privacyTitle: 'Rien qu’à toi.',
      privacyBody:
        'Pas de compte. Pas de pistage. Tout reste sur cet appareil — tes progrès, tes notes, ton parcours. Privé par conception.',
      languageTitle: 'Choisis ta langue',
    },
  },
  settings: {
    title: 'Toi',
    language: 'Langue',
    sound: 'Effets sonores',
    on: 'Activé',
    off: 'Désactivé',
    privacyTitle: 'Confidentialité',
    privacyBody:
      'Spark garde tout en local sur ton appareil. Pas de compte, pas de statistiques, aucune donnée ne quitte ton téléphone — sauf le texte que tu choisis d’envoyer au coach.',
    resetTitle: 'Repartir de zéro',
    resetBody: 'Efface tous les progrès, badges et réglages sur cet appareil.',
    resetBtn: 'Tout effacer',
    resetConfirm: 'Vraiment tout effacer ? Cette action est irréversible.',
    resetYes: 'Oui, tout effacer',
    about: 'Conçu pour le courage discret. Version',
  },
}
