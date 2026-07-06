import type { BadgeDef } from './types'

export const BADGES: BadgeDef[] = [
  {
    id: 'first-spark',
    name: { en: 'First Spark', de: 'Erster Funke', fr: 'Première étincelle' },
    desc: {
      en: 'Complete your first challenge',
      de: 'Schließe deine erste Challenge ab',
      fr: 'Termine ton premier défi',
    },
  },
  {
    id: 'kindling',
    name: { en: 'Kindling', de: 'Anzünder', fr: 'Petit bois' },
    desc: {
      en: 'Complete 5 challenges',
      de: 'Schließe 5 Challenges ab',
      fr: 'Termine 5 défis',
    },
  },
  {
    id: 'steady-flame',
    name: { en: 'Steady Flame', de: 'Stetige Flamme', fr: 'Flamme régulière' },
    desc: {
      en: 'Complete 15 challenges',
      de: 'Schließe 15 Challenges ab',
      fr: 'Termine 15 défis',
    },
  },
  {
    id: 'bonfire',
    name: { en: 'Bonfire', de: 'Lagerfeuer', fr: 'Feu de camp' },
    desc: {
      en: 'Complete 40 challenges',
      de: 'Schließe 40 Challenges ab',
      fr: 'Termine 40 défis',
    },
  },
  {
    id: 'wildfire',
    name: { en: 'Wildfire', de: 'Lauffeuer', fr: 'Feu de forêt' },
    desc: {
      en: 'Complete 100 challenges',
      de: 'Schließe 100 Challenges ab',
      fr: 'Termine 100 défis',
    },
  },
  {
    id: 'streak-3',
    name: { en: 'Three in a Row', de: 'Drei am Stück', fr: 'Trois d’affilée' },
    desc: {
      en: 'Keep a 3-day streak',
      de: 'Halte eine Serie von 3 Tagen',
      fr: 'Maintiens une série de 3 jours',
    },
  },
  {
    id: 'streak-7',
    name: { en: 'One Full Week', de: 'Eine ganze Woche', fr: 'Une semaine entière' },
    desc: {
      en: 'Keep a 7-day streak',
      de: 'Halte eine Serie von 7 Tagen',
      fr: 'Maintiens une série de 7 jours',
    },
  },
  {
    id: 'streak-14',
    name: { en: 'Fortnight of Fire', de: 'Zwei Wochen Feuer', fr: 'Quinzaine de feu' },
    desc: {
      en: 'Keep a 14-day streak',
      de: 'Halte eine Serie von 14 Tagen',
      fr: 'Maintiens une série de 14 jours',
    },
  },
  {
    id: 'streak-30',
    name: { en: 'The Habit', de: 'Die Gewohnheit', fr: 'L’habitude' },
    desc: {
      en: 'Keep a 30-day streak',
      de: 'Halte eine Serie von 30 Tagen',
      fr: 'Maintiens une série de 30 jours',
    },
  },
  {
    id: 'tier-3',
    name: { en: 'Conversationalist', de: 'Gesprächsmensch', fr: 'Causeur' },
    desc: {
      en: 'Reach Tier 3',
      de: 'Erreiche Stufe 3',
      fr: 'Atteins le niveau 3',
    },
  },
  {
    id: 'tier-5',
    name: { en: 'Halfway Up', de: 'Auf halber Höhe', fr: 'À mi-chemin' },
    desc: {
      en: 'Reach Tier 5',
      de: 'Erreiche Stufe 5',
      fr: 'Atteins le niveau 5',
    },
  },
  {
    id: 'tier-8',
    name: { en: 'Intentional', de: 'Mit Absicht', fr: 'Intentionnel' },
    desc: {
      en: 'Reach Tier 8',
      de: 'Erreiche Stufe 8',
      fr: 'Atteins le niveau 8',
    },
  },
  {
    id: 'tier-10',
    name: { en: 'The Summit', de: 'Der Gipfel', fr: 'Le sommet' },
    desc: {
      en: 'Reach Tier 10',
      de: 'Erreiche Stufe 10',
      fr: 'Atteins le niveau 10',
    },
  },
  {
    id: 'brave-heart',
    name: { en: 'Brave Heart', de: 'Tapferes Herz', fr: 'Cœur vaillant' },
    desc: {
      en: 'Complete a challenge from Tier 7 or above',
      de: 'Schließe eine Challenge ab Stufe 7 ab',
      fr: 'Termine un défi de niveau 7 ou plus',
    },
  },
  {
    id: 'hot-streak',
    name: { en: 'On Fire Today', de: 'Heute in Fahrt', fr: 'En feu aujourd’hui' },
    desc: {
      en: 'Complete 3 challenges in one day',
      de: 'Schließe 3 Challenges an einem Tag ab',
      fr: 'Termine 3 défis en une journée',
    },
  },
  {
    id: 'comeback',
    name: { en: 'The Comeback', de: 'Das Comeback', fr: 'Le retour' },
    desc: {
      en: 'Return after 3+ days away and complete a challenge',
      de: 'Komm nach 3+ Tagen Pause zurück und schließe eine Challenge ab',
      fr: 'Reviens après 3 jours ou plus et termine un défi',
    },
  },
]

const byId = new Map(BADGES.map((b) => [b.id, b]))

export function badgeById(id: string): BadgeDef | undefined {
  return byId.get(id)
}
