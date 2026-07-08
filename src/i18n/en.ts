export const en = {
  common: {
    appName: 'Spark',
    continue: 'Continue',
    cancel: 'Cancel',
    close: 'Close',
    back: 'Back',
    tier: 'Tier',
    xp: 'XP',
    day: 'day',
    days: 'days',
    locked: 'Locked',
  },
  tabs: {
    deck: 'Deck',
    progress: 'Progress',
    you: 'You',
  },
  deck: {
    challengesLeft: (n: number) =>
      n === 1 ? '1 card in this round' : `${n} cards in this round`,
    accept: 'Take it on',
    notNow: 'Not now',
    swipeHint: 'Swipe right to accept · left for later',
    emptyTitle: 'Deck complete',
    emptyBody:
      'You’ve been through every card you can reach right now. Come back tomorrow — or replay a favourite from your progress.',
    reshuffle: 'Shuffle the deck again',
    emptyFilterTitle: 'No cards here',
    emptyFilterBody:
      'You’ve been through every card in this category for now. Try another one — or come back tomorrow.',
    categories: {
      all: 'All',
      attractive: 'Attractive Person',
      stranger: 'Stranger',
      friends: 'Friends & Family',
      service: 'Waiter / Service',
      colleague: 'Colleague',
    },
    tipLabel: 'Why this works',
    xpLabel: (xp: number) => `+${xp} XP`,
    nextTierAt: (xp: number) => `Next tier at ${xp} XP`,
    maxTier: 'Top tier reached',
  },
  timer: {
    title: 'Your moment is now',
    subtitle: 'Five minutes. One small act of courage. You choose the moment.',
    done: 'I did it',
    skip: 'Not this time',
    expired: 'Time’s up — but the door is still open. Did you go for it?',
    left: 'left',
  },
  completion: {
    doneTitle: 'You did it.',
    doneSub: 'That took real courage — and you found it.',
    skipTitle: 'That’s okay.',
    skipSub:
      'Skipping is information, not failure. The card comes back when you’re ready.',
    noteLabel: 'How did it go? (just for you)',
    notePlaceholder: 'A sentence or two — what happened, how it felt…',
    askCoach: 'Get a coach reflection',
    continueBtn: 'Keep going',
    levelUpTitle: 'Tier unlocked',
    levelUpBody: (tier: string) => `Welcome to “${tier}”. New challenges are waiting.`,
    badgeEarned: 'Badge earned',
  },
  coach: {
    title: 'Coach',
    thinking: 'Your coach is thinking…',
    error: 'The coach is unreachable right now — here’s a thought to keep:',
    offlineFallbacks: [
      'What you just did matters more than how it felt. Every rep rewires the fear a little — be proud of the attempt itself.',
      'Notice what actually happened versus what your fear predicted. That gap is where your confidence grows.',
      'Courage isn’t the absence of nerves — it’s acting alongside them. You just proved you can.',
    ],
  },
  progress: {
    title: 'Your progress',
    streak: 'Streak',
    bestStreak: 'Best',
    completed: 'Done',
    activity: 'Last 4 weeks',
    tiers: 'Your climb',
    badges: 'Badges',
    empty: 'Your first completed challenge will light this screen up.',
    xpTotal: 'Total XP',
  },
  onboarding: {
    skip: 'Skip',
    start: 'Begin',
    next: 'Next',
    slides: {
      welcomeTitle: 'Small acts of courage.',
      welcomeBody:
        'Spark helps you get comfortable approaching people you find attractive — one tiny real-world challenge at a time. No lines, no tricks. Just practice.',
      howTitle: 'Swipe. Act. Grow.',
      howBody:
        'Pick a card, take five minutes, and do one small brave thing. Completing challenges earns XP and unlocks harder tiers — from holding eye contact to asking someone out.',
      privacyTitle: 'Yours alone.',
      privacyBody:
        'No account. No tracking. Everything you do here stays on this device — your progress, your notes, your journey. Private by design.',
      languageTitle: 'Choose your language',
    },
  },
  settings: {
    title: 'You',
    language: 'Language',
    sound: 'Sound effects',
    on: 'On',
    off: 'Off',
    privacyTitle: 'Privacy',
    privacyBody:
      'Spark stores everything locally on your device. No account, no analytics, no data ever leaves your phone — except the text you choose to send to the coach.',
    resetTitle: 'Start over',
    resetBody: 'Erase all progress, badges and settings on this device.',
    resetBtn: 'Erase everything',
    resetConfirm: 'Really erase all progress? This cannot be undone.',
    resetYes: 'Yes, erase it all',
    about: 'Made for quiet courage. Version',
  },
}

export type Dict = typeof en
