import type { Dict } from './en'

export const de: Dict = {
  common: {
    appName: 'Spark',
    continue: 'Weiter',
    cancel: 'Abbrechen',
    close: 'Schließen',
    back: 'Zurück',
    tier: 'Stufe',
    xp: 'XP',
    day: 'Tag',
    days: 'Tage',
    locked: 'Gesperrt',
  },
  tabs: {
    deck: 'Deck',
    library: 'Bibliothek',
    progress: 'Fortschritt',
    you: 'Du',
  },
  deck: {
    challengesLeft: (n: number) =>
      n === 1 ? '1 Karte in dieser Runde' : `${n} Karten in dieser Runde`,
    accept: 'Ich mach das',
    notNow: 'Später',
    swipeHint: 'Nach rechts wischen zum Annehmen · nach links für später',
    emptyTitle: 'Deck geschafft',
    emptyBody:
      'Du bist durch alle Karten, die du gerade erreichen kannst. Komm morgen wieder – oder wiederhole einen Favoriten.',
    reshuffle: 'Deck neu mischen',
    emptyFilterTitle: 'Keine Karten hier',
    emptyFilterBody:
      'Du bist vorerst durch alle Karten dieser Kategorie. Probier eine andere – oder komm morgen wieder.',
    categories: {
      all: 'Alle',
      attractive: 'Attraktive Person',
      stranger: 'Fremde',
      friends: 'Freunde & Familie',
      service: 'Kellner / Service',
      colleague: 'Kollegen',
      coldRomantic: 'Opener · Flirt',
      coldStranger: 'Opener · Fremde',
      coldService: 'Opener · Personal',
      coldFriends: 'Opener · Freunde',
      coldFamily: 'Opener · Familie',
    },
    tipLabel: 'Warum das wirkt',
    xpLabel: (xp: number) => `+${xp} XP`,
    nextTierAt: (xp: number) => `Nächste Stufe bei ${xp} XP`,
    maxTier: 'Höchste Stufe erreicht',
  },
  timer: {
    title: 'Dein Moment ist jetzt',
    subtitle: 'Fünf Minuten. Ein kleiner Akt von Mut. Du wählst den Moment.',
    done: 'Geschafft',
    skip: 'Diesmal nicht',
    expired: 'Zeit um – aber die Tür ist noch offen. Hast du dich getraut?',
    left: 'übrig',
  },
  completion: {
    doneTitle: 'Du hast es getan.',
    doneSub: 'Das hat echten Mut gekostet – und du hast ihn gefunden.',
    skipTitle: 'Das ist okay.',
    skipSub:
      'Überspringen ist Information, kein Versagen. Die Karte kommt zurück, wenn du bereit bist.',
    noteLabel: 'Wie ist es gelaufen? (nur für dich)',
    notePlaceholder: 'Ein, zwei Sätze – was passiert ist, wie es sich anfühlte …',
    askCoach: 'Coach-Feedback holen',
    continueBtn: 'Weitermachen',
    levelUpTitle: 'Stufe freigeschaltet',
    levelUpBody: (tier: string) =>
      `Willkommen bei „${tier}“. Neue Challenges warten.`,
    badgeEarned: 'Abzeichen verdient',
  },
  coach: {
    title: 'Coach',
    thinking: 'Dein Coach denkt nach …',
    error: 'Der Coach ist gerade nicht erreichbar – hier ein Gedanke für dich:',
    offlineFallbacks: [
      'Was du gerade getan hast, zählt mehr als wie es sich angefühlt hat. Jede Wiederholung schwächt die Angst ein Stück – sei stolz auf den Versuch selbst.',
      'Vergleiche, was wirklich passiert ist, mit dem, was deine Angst vorhergesagt hat. In dieser Lücke wächst dein Selbstvertrauen.',
      'Mut ist nicht die Abwesenheit von Nervosität – es ist Handeln trotz ihr. Du hast gerade bewiesen, dass du das kannst.',
    ],
  },
  library: {
    title: 'Bibliothek',
    subtitle: 'Kurze Guides für echte Gespräche. Tippe zum Lesen.',
  },
  progress: {
    title: 'Dein Fortschritt',
    streak: 'Serie',
    bestStreak: 'Rekord',
    completed: 'Geschafft',
    activity: 'Letzte 4 Wochen',
    tiers: 'Dein Aufstieg',
    badges: 'Abzeichen',
    empty: 'Deine erste geschaffte Challenge bringt diesen Bildschirm zum Leuchten.',
    xpTotal: 'Gesamt-XP',
  },
  onboarding: {
    skip: 'Überspringen',
    start: 'Loslegen',
    next: 'Weiter',
    slides: {
      welcomeTitle: 'Kleine Akte von Mut.',
      welcomeBody:
        'Spark hilft dir, Menschen anzusprechen, die du attraktiv findest – mit einer kleinen realen Challenge nach der anderen. Keine Sprüche, keine Tricks. Nur Übung.',
      howTitle: 'Wischen. Handeln. Wachsen.',
      howBody:
        'Wähl eine Karte, nimm dir fünf Minuten und tu eine kleine mutige Sache. Geschaffte Challenges bringen XP und schalten härtere Stufen frei – vom Blickkontakt bis zur Verabredung.',
      privacyTitle: 'Gehört nur dir.',
      privacyBody:
        'Kein Konto. Kein Tracking. Alles bleibt auf diesem Gerät – dein Fortschritt, deine Notizen, dein Weg. Privat von Grund auf.',
      languageTitle: 'Wähle deine Sprache',
    },
  },
  settings: {
    title: 'Du',
    language: 'Sprache',
    sound: 'Soundeffekte',
    on: 'An',
    off: 'Aus',
    privacyTitle: 'Privatsphäre',
    privacyBody:
      'Spark speichert alles lokal auf deinem Gerät. Kein Konto, keine Analyse, keine Daten verlassen dein Handy – außer dem Text, den du selbst an den Coach schickst.',
    resetTitle: 'Neu anfangen',
    resetBody: 'Löscht allen Fortschritt, Abzeichen und Einstellungen auf diesem Gerät.',
    resetBtn: 'Alles löschen',
    resetConfirm: 'Wirklich allen Fortschritt löschen? Das lässt sich nicht rückgängig machen.',
    resetYes: 'Ja, alles löschen',
    about: 'Gemacht für leisen Mut. Version',
  },
}
