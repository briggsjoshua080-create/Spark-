import type { Challenge } from '../types'

/** Cold-approach openers — Strangers. Platonic, general social lines. */
export const coldStrangers: Challenge[] = [
  {
    id: 'ca-str-01',
    tier: 3,
    category: 'coldStranger',
    text: {
      en: 'What’s your story?',
      de: 'Was ist deine Geschichte?',
      fr: 'C’est quoi, ton histoire ?',
    },
    tip: {
      en: 'Big open questions signal real curiosity — people can answer as lightly or deeply as they like.',
      de: 'Große offene Fragen zeigen echte Neugier – die Antwort darf so leicht oder tief sein, wie sie mag.',
      fr: 'Les grandes questions ouvertes montrent une vraie curiosité — chacun choisit la profondeur de sa réponse.',
    },
  },
  {
    id: 'ca-str-02',
    tier: 3,
    category: 'coldStranger',
    text: {
      en: 'Working on anything exciting lately?',
      de: 'Arbeitest du gerade an etwas Spannendem?',
      fr: 'Tu bosses sur un truc qui t’emballe en ce moment ?',
    },
    tip: {
      en: 'Better than “what do you do?” — it invites passion instead of a job title.',
      de: 'Besser als „Was machst du beruflich?“ – es lädt Begeisterung ein statt einer Berufsbezeichnung.',
      fr: 'Mieux que « tu fais quoi dans la vie ? » — ça invite la passion plutôt que l’intitulé de poste.',
    },
  },
  {
    id: 'ca-str-03',
    tier: 3,
    category: 'coldStranger',
    text: {
      en: 'What was the highlight of your day today?',
      de: 'Was war heute das Highlight deines Tages?',
      fr: 'C’était quoi, le meilleur moment de ta journée ?',
    },
    tip: {
      en: 'It nudges people toward a good memory — you become part of a pleasant moment just by asking.',
      de: 'Die Frage lenkt auf eine schöne Erinnerung – allein durchs Fragen wirst du Teil eines guten Moments.',
      fr: 'La question oriente vers un bon souvenir — rien qu’en la posant, tu deviens un moment agréable.',
    },
  },
  {
    id: 'ca-str-04',
    tier: 3,
    category: 'coldStranger',
    text: {
      en: 'What personal passion project are you working on right now?',
      de: 'An welchem Herzensprojekt arbeitest du gerade?',
      fr: 'Quel projet perso te passionne en ce moment ?',
    },
    tip: {
      en: 'Everyone has something they wish they’d be asked about. This is that question.',
      de: 'Jeder Mensch hat etwas, nach dem er sich zu fragen wünscht. Das hier ist genau diese Frage.',
      fr: 'Tout le monde a un sujet dont il rêve qu’on lui parle. C’est exactement cette question.',
    },
  },
  {
    id: 'ca-str-05',
    tier: 3,
    category: 'coldStranger',
    setting: 'bar',
    text: {
      en: 'How do you know the host?',
      de: 'Woher kennst du den Gastgeber?',
      fr: 'Comment tu connais la personne qui organise ?',
    },
    tip: {
      en: 'The classic party opener — a guaranteed shared topic, since you both know the same person.',
      de: 'Der Party-Klassiker – ein garantiert gemeinsames Thema, ihr kennt ja denselben Menschen.',
      fr: 'Le classique des soirées — un sujet commun garanti, puisque vous connaissez la même personne.',
    },
  },
  {
    id: 'ca-str-06',
    tier: 3,
    category: 'coldStranger',
    text: {
      en: 'Any exciting plans this summer?',
      de: 'Hast du diesen Sommer etwas Spannendes vor?',
      fr: 'Des projets sympas pour cet été ?',
    },
    tip: {
      en: 'Future plans are easy, positive territory — and they naturally branch into travel, people, dreams.',
      de: 'Zukunftspläne sind leichtes, positives Terrain – und verzweigen von allein zu Reisen, Menschen, Träumen.',
      fr: 'Les projets à venir sont un terrain facile et positif — ils mènent naturellement aux voyages, aux gens, aux rêves.',
    },
  },
  {
    id: 'ca-str-07',
    tier: 3,
    category: 'coldStranger',
    text: {
      en: 'That’s a beautiful [item] — where’s it from?',
      de: 'Das ist ein wunderschönes [Stück] – woher hast du das?',
      fr: 'Il est magnifique, ton [objet] — il vient d’où ?',
    },
    tip: {
      en: 'A genuine compliment plus a question — the question is what turns praise into conversation.',
      de: 'Ehrliches Kompliment plus Frage – erst die Frage macht aus dem Lob ein Gespräch.',
      fr: 'Compliment sincère plus question — c’est la question qui transforme l’éloge en conversation.',
    },
  },
  {
    id: 'ca-str-08',
    tier: 3,
    category: 'coldStranger',
    text: {
      en: 'What are you doing?',
      de: 'Was machst du da?',
      fr: 'Qu’est-ce que tu fabriques là ?',
    },
    tip: {
      en: 'Delivered with a warm, curious tone this is pure play — the smile carries it, not the words.',
      de: 'Mit warmem, neugierigem Ton ist das reines Spiel – das Lächeln trägt es, nicht die Worte.',
      fr: 'Sur un ton chaleureux et curieux, c’est du pur jeu — c’est le sourire qui porte, pas les mots.',
    },
  },
  {
    id: 'ca-str-09',
    tier: 3,
    category: 'coldStranger',
    setting: 'street',
    text: {
      en: 'How’s your morning going?',
      de: 'Wie läuft dein Morgen so?',
      fr: 'Elle se passe bien, ta matinée ?',
    },
    tip: {
      en: 'Low stakes, zero cleverness needed. Warm delivery matters more than the words.',
      de: 'Kein Risiko, keine Raffinesse nötig. Der warme Ton zählt mehr als der Inhalt.',
      fr: 'Aucun enjeu, aucune astuce requise. Le ton chaleureux compte plus que les mots.',
    },
  },
  {
    id: 'ca-str-10',
    tier: 3,
    category: 'coldStranger',
    text: {
      en: 'I love your [detail] — [follow-up question].',
      de: 'Ich mag dein [Detail] – [Anschlussfrage].',
      fr: 'J’adore ton [détail] — [question de relance].',
    },
    tip: {
      en: 'The formula behind half of all good openers: notice something real, then ask about it.',
      de: 'Die Formel hinter der Hälfte aller guten Opener: etwas Echtes bemerken, dann danach fragen.',
      fr: 'La formule derrière la moitié des bonnes ouvertures : remarquer un vrai détail, puis poser une question dessus.',
    },
  },
  {
    id: 'ca-str-11',
    tier: 3,
    category: 'coldStranger',
    text: {
      en: 'You’d think I’d know by now after all these visits.',
      de: 'Man sollte meinen, ich wüsste das langsam – so oft, wie ich hier bin.',
      fr: 'On pourrait croire que je saurais, depuis le temps que je viens ici.',
    },
    tip: {
      en: 'Self-aware humor makes a functional question human — you’re laughing at yourself first.',
      de: 'Selbstironie macht eine Sachfrage menschlich – du lachst zuerst über dich selbst.',
      fr: 'L’autodérision humanise une question pratique — tu ris de toi en premier.',
    },
  },
  {
    id: 'ca-str-12',
    tier: 3,
    category: 'coldStranger',
    setting: 'cafe',
    text: {
      en: 'How’s the [drink] here?',
      de: 'Wie ist das [Getränk] hier so?',
      fr: 'Ça vaut quoi, la [boisson] ici ?',
    },
    tip: {
      en: 'Asking for a tiny recommendation flatters gently — everyone likes being the local expert.',
      de: 'Nach einer kleinen Empfehlung zu fragen schmeichelt sanft – jeder ist gern der Experte vor Ort.',
      fr: 'Demander une petite recommandation flatte en douceur — tout le monde aime être l’expert du coin.',
    },
  },
  {
    id: 'ca-str-13',
    tier: 3,
    category: 'coldStranger',
    setting: 'bookstore',
    text: {
      en: 'Do you recommend that one? I was thinking about getting it.',
      de: 'Würdest du das empfehlen? Ich hatte überlegt, es mir zu holen.',
      fr: 'Tu le recommandes ? Je pensais justement le prendre.',
    },
    tip: {
      en: 'You’re asking for expertise on something they already chose — an effortless yes to answer.',
      de: 'Du fragst nach Expertise zu etwas, das die Person selbst gewählt hat – eine mühelose Antwort.',
      fr: 'Tu demandes un avis sur un choix déjà fait — répondre est un plaisir sans effort.',
    },
  },
  {
    id: 'ca-str-14',
    tier: 3,
    category: 'coldStranger',
    setting: 'bookstore',
    text: {
      en: 'What are you reading right now?',
      de: 'Was liest du gerade?',
      fr: 'Tu lis quoi en ce moment ?',
    },
    tip: {
      en: 'Readers love this question. The answer tells you more about them than an hour of small talk.',
      de: 'Lesende lieben diese Frage. Die Antwort verrät mehr als eine Stunde Small Talk.',
      fr: 'Les lecteurs adorent cette question. La réponse en dit plus qu’une heure de bavardage.',
    },
  },
  {
    id: 'ca-str-15',
    tier: 3,
    category: 'coldStranger',
    setting: 'transit',
    text: {
      en: 'Long day, huh?',
      de: 'Langer Tag, was?',
      fr: 'Longue journée, hein ?',
    },
    tip: {
      en: 'A shared sigh is a shared moment. If they just nod, that’s fine — the door was opened kindly.',
      de: 'Ein gemeinsames Seufzen ist ein gemeinsamer Moment. Nur ein Nicken zurück? Auch gut – die Tür war freundlich offen.',
      fr: 'Un soupir partagé est un moment partagé. Un simple hochement en retour ? Très bien — la porte était ouverte gentiment.',
    },
  },
  {
    id: 'ca-str-16',
    tier: 3,
    category: 'coldStranger',
    setting: 'event',
    text: {
      en: 'What session surprised you most so far?',
      de: 'Welcher Programmpunkt hat dich bisher am meisten überrascht?',
      fr: 'Quelle session t’a semblé la plus surprenante jusqu’ici ?',
    },
    tip: {
      en: '“Surprised” beats “liked” — it asks for a story, not a rating.',
      de: '„Überrascht“ schlägt „gefallen“ – du fragst nach einer Geschichte, nicht nach einer Bewertung.',
      fr: '« Surprenante » vaut mieux que « préférée » — tu demandes une histoire, pas une note.',
    },
  },
  {
    id: 'ca-str-17',
    tier: 3,
    category: 'coldStranger',
    setting: 'event',
    text: {
      en: 'I’m torn between X and Y — did you catch either?',
      de: 'Ich schwanke zwischen X und Y – warst du in einem von beiden?',
      fr: 'J’hésite entre X et Y — tu as vu l’un des deux ?',
    },
    tip: {
      en: 'Asking for advice hands them a small, easy way to help — and helping builds instant rapport.',
      de: 'Um Rat zu fragen gibt eine kleine, leichte Gelegenheit zu helfen – und Helfen schafft sofort Nähe.',
      fr: 'Demander conseil offre une petite occasion d’aider — et aider crée un lien immédiat.',
    },
  },
  {
    id: 'ca-str-18',
    tier: 3,
    category: 'coldStranger',
    setting: 'event',
    text: {
      en: 'What prompted you to sign up?',
      de: 'Was hat dich hierher geführt?',
      fr: 'C’est quoi, ce qui t’a donné envie de t’inscrire ?',
    },
    tip: {
      en: 'Motivations are more interesting than facts — you learn what someone cares about, fast.',
      de: 'Beweggründe sind spannender als Fakten – du erfährst schnell, was jemandem wichtig ist.',
      fr: 'Les motivations sont plus intéressantes que les faits — tu découvres vite ce qui compte pour l’autre.',
    },
  },
  {
    id: 'ca-str-19',
    tier: 3,
    category: 'coldStranger',
    setting: 'gym',
    text: {
      en: 'Do you mind spotting me?',
      de: 'Magst du mir kurz Hilfestellung geben?',
      fr: 'Ça t’embête de m’assurer sur cette série ?',
    },
    tip: {
      en: 'A legitimate gym ask that starts a real interaction — and thanking them after is your second opener.',
      de: 'Eine völlig legitime Gym-Bitte, die echten Kontakt schafft – das Danke danach ist dein zweiter Opener.',
      fr: 'Une demande légitime à la salle qui crée un vrai contact — le merci d’après est ta deuxième ouverture.',
    },
  },
  {
    id: 'ca-str-20',
    tier: 3,
    category: 'coldStranger',
    setting: 'gym',
    text: {
      en: 'Is there a form cue that helped you with this movement?',
      de: 'Hast du einen Technik-Tipp, der dir bei dieser Übung geholfen hat?',
      fr: 'Tu aurais un conseil de technique pour ce mouvement ?',
    },
    tip: {
      en: 'Asking about technique respects their expertise and their time — gym-perfect.',
      de: 'Nach Technik zu fragen respektiert Können und Zeit – perfekt fürs Gym.',
      fr: 'Demander la technique respecte l’expertise et le temps de l’autre — parfait pour la salle.',
    },
  },
  {
    id: 'ca-str-21',
    tier: 3,
    category: 'coldStranger',
    setting: 'beach',
    text: {
      en: 'Having a good time? I’m [name].',
      de: 'Na, guter Tag heute? Ich bin [Name].',
      fr: 'Ça se passe bien ? Moi, c’est [prénom].',
    },
    tip: {
      en: 'Simple check-in plus your name — at the beach, relaxed and unhurried wins.',
      de: 'Kurzes Einchecken plus dein Name – am Strand gewinnt entspannt und ohne Eile.',
      fr: 'Un petit signe amical plus ton prénom — à la plage, décontracté et sans hâte gagne.',
    },
  },
]
