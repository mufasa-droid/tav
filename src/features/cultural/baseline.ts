import type {
  CourseLevel,
  CourseStatus,
  CulturalArticleCategory,
  KnowledgeCategory,
  ProverbEntryType,
} from '@/types/database';

export interface LanguageItem {
  id: string;
  code: string;
  name: string;
  native_name: string;
  description: string;
  is_active: boolean;
  is_default: boolean;
}

export interface DailySessionItem {
  id: string;
  language_id: string;
  title: string;
  word_or_phrase: string;
  phonetic_guide: string | null;
  tone_pattern: string | null;
  english_meaning: string;
  usage_example_yoruba: string;
  usage_example_english: string;
  cultural_note: string | null;
  exercise_question: string;
  exercise_options: string[];
  exercise_correct_index: number;
  publish_date: string;
  status: CourseStatus;
}

export interface StoryItem {
  id: string;
  language_id: string;
  title: string;
  slug: string;
  level: CourseLevel;
  summary: string | null;
  yoruba_text: string;
  english_translation: string;
  cultural_explanation: string | null;
  status: CourseStatus;
}

export interface ProverbIdiomItem {
  id: string;
  language_id: string;
  entry_type: ProverbEntryType;
  yoruba_text: string;
  literal_translation: string;
  english_meaning: string;
  cultural_usage: string | null;
  status: CourseStatus;
}

export interface CulturalArticleItem {
  id: string;
  language_id: string;
  category: CulturalArticleCategory;
  title: string;
  slug: string;
  summary: string;
  body: string;
  status: CourseStatus;
}

export interface KnowledgeEntryItem {
  id: string;
  language_id: string;
  term: string;
  english_translation: string;
  category: KnowledgeCategory;
  part_of_speech: string | null;
  tone_breakdown: string | null;
  example_yoruba: string | null;
  example_english: string | null;
  cultural_note: string | null;
  status: CourseStatus;
}

export const DEFAULT_YORUBA_LANGUAGE_ID = '00000000-0000-0000-0000-000000000001';

export const baselineLanguages: LanguageItem[] = [
  {
    id: DEFAULT_YORUBA_LANGUAGE_ID,
    code: 'yo',
    name: 'Yorùbá',
    native_name: 'Èdè Yorùbá',
    description:
      'Tonal West African language spoken across southwestern Nigeria, Benin, Togo, and the global diaspora.',
    is_active: true,
    is_default: true,
  },
];

export const baselineDailySessions: DailySessionItem[] = [
  {
    id: 'daily-1',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    title: 'Morning Honorifics & Warmth',
    word_or_phrase: 'Ẹ kú àárọ̀ o',
    phonetic_guide: 'eh koo ah-ah-roh oh',
    tone_pattern: 'Re • Mí • Dó-Dó • Re',
    english_meaning: 'Good morning (polite / respectful)',
    usage_example_yoruba: 'Ẹ kú àárọ̀ o, màmá. Ṣé àlàáfíà ni ẹ jí?',
    usage_example_english: 'Good morning, ma. Did you wake up in peace?',
    cultural_note:
      'Using "Ẹ" instead of "O" shows respect to elders, parents, or anyone you are addressing politely. Adding "o" at the end softens the greeting with warmth.',
    exercise_question: 'Which pronoun prefix makes a Yorùbá greeting polite when addressing an elder?',
    exercise_options: ['O kú àárọ̀', 'Ẹ kú àárọ̀', 'Mo kú àárọ̀', 'Wọ́n kú àárọ̀'],
    exercise_correct_index: 1,
    publish_date: '2026-12-17',
    status: 'published',
  },
  {
    id: 'daily-2',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    title: 'Character & Integrity',
    word_or_phrase: 'Ọmọlúàbí',
    phonetic_guide: 'oh-moh-loo-ah-bee',
    tone_pattern: 'Re-Re-Mí-Dó-Mí',
    english_meaning: 'A person of noble character, integrity, and respect',
    usage_example_yoruba: 'Ìwà rere ni àmì Ọmọlúàbí.',
    usage_example_english: 'Good character is the mark of a person of integrity.',
    cultural_note:
      'Ọmọlúàbí is a foundational Yorùbá philosophical ideal combining humility, truthfulness, courage, hard work, and respect for others.',
    exercise_question: 'What does "Ọmọlúàbí" primarily describe in Yorùbá culture?',
    exercise_options: [
      'A royal palace title',
      'A person of noble character and integrity',
      'A harvest festival',
      'A type of talking drum',
    ],
    exercise_correct_index: 1,
    publish_date: '2026-12-16',
    status: 'published',
  },
  {
    id: 'daily-3',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    title: 'Peace & Well-being',
    word_or_phrase: 'Àlàáfíà ni',
    phonetic_guide: 'ah-lah-ah-fee-ah nee',
    tone_pattern: 'Dó-Dó-Mí-Mí-Re • Re',
    english_meaning: 'All is peaceful / I am well',
    usage_example_yoruba: 'Báwo ni ilé? Àlàáfíà ni, a dúpẹ́.',
    usage_example_english: 'How is the household? All is well, we give thanks.',
    cultural_note:
      'Àlàáfíà goes beyond physical health; it expresses harmony across family, work, and community.',
    exercise_question: 'How do you reply "All is well, we give thanks" in Yorùbá?',
    exercise_options: [
      'Ọjà ti kún',
      'Àlàáfíà ni, a dúpẹ́',
      'O d’àárọ̀',
      'Ẹ̀lọ̀ ni eléyìí',
    ],
    exercise_correct_index: 1,
    publish_date: '2026-12-15',
    status: 'published',
  },
];

export const baselineStories: StoryItem[] = [
  {
    id: 'story-1',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    title: 'Ọ̀rọ̀ Àgbà: A Visit to Grandma’s Courtyard',
    slug: 'visit-to-grandmas-courtyard',
    level: 'beginner',
    summary:
      'A gentle dialogue between Tunde and his grandmother about morning greetings, gratitude, and sharing breakfast.',
    yoruba_text: `Ní àárọ̀ ọjọ́ Àbámẹ́ta, Túndé jí ní kùtùkùtù láti lọ kí ìyá àgbà rẹ̀.

Nígbà tí ó dé àgbàlá, ó tẹríba, ó sì wí pé: "Ẹ kú àárọ̀ o, Màmá."

Ìyá àgbà rẹ̀ rẹ́rìn-ín músẹ́, ó sì dáhùn pé: "Ẹ kú àárọ̀, ọmọ mi. Ṣé àlàáfíà ni o jí?"

"Bẹ́ẹ̀ ni, Màmá. A dúpẹ́," Túndé fèsì.

Ìyá àgbà fún un ní àkàrà gbóná àti ògì. Túndé dúpẹ́ lọ́wọ́ rẹ̀ pẹ̀lú ìtẹríba.`,
    english_translation: `On Saturday morning, Túndé woke up early to greet his grandmother.

When he arrived at the courtyard, he bowed respectfully and said: "Good morning, Grandma."

His grandmother smiled gently and replied: "Good morning, my child. Did you wake up in peace?"

"Yes, Grandma. We give thanks," Túndé answered.

Grandma gave him warm bean cakes (àkàrà) and corn porridge (ògì). Túndé thanked her with humility.`,
    cultural_explanation:
      'Notice how Túndé pairs the honorific pronoun "Ẹ" with a physical gesture of respect ("ìtẹríba" — bowing or prostrating). In Yorùbá households, morning greetings set the moral tone for the day before any request or meal takes place.',
    status: 'published',
  },
  {
    id: 'story-2',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    title: 'Ní Ọjà Ọba: Bargaining with Kindness',
    slug: 'at-the-kings-market',
    level: 'intermediate',
    summary:
      'Àdùkẹ́ visits the central market to buy fresh plantains and learns how warmth and proverbs smooth every negotiation.',
    yoruba_text: `Àdùkẹ́ dé ọjà ní ọ̀sán láti ra ọ̀gẹ̀dẹ̀ dídùn. Ó kí olójà náà tọ̀yàyàtọ̀yàyà: "Ẹ kú ọjà o, Ìyá."

Olójà náà dáhùn pé: "Ẹ káàbọ̀, ọmọ rere. Kí ni ẹ fẹ́ rà?"

Àdùkẹ́ béèrè pé: "Ẹ̀lọ̀ ni ọ̀gẹ̀dẹ̀ yìí?"

"Ẹgbẹ̀rún méjì náírà ni," olójà wí.

Àdùkẹ́ rẹ́rìn-ín, ó sì sọ pé: "Ìyá mi, ẹ dín owó ẹ̀ kù díẹ̀ fún mi. Olóore kì í gbàgbé ọ̀rẹ́."

Olójà náà rẹ́rìn-ín pẹ̀lú rẹ̀, ó sì gbà láti dín owó náà kù.`,
    english_translation: `Àdùkẹ́ arrived at the market in the afternoon to buy sweet plantains. She greeted the trader warmly: "Greetings at your stall, Mother."

The trader replied: "Welcome, good child. What would you like to buy?"

Àdùkẹ́ asked: "How much is this plantain?"

"It is two thousand naira," the trader said.

Àdùkẹ́ smiled and said: "My mother, please reduce the price a little for me. A generous person never forgets a friend."

The trader laughed with her and agreed to lower the price.`,
    cultural_explanation:
      'In traditional Yorùbá markets ("ọjà"), bargaining is social rather than adversarial. Opening with "Ẹ kú ọjà" (acknowledging the trader’s work) and addressing an older woman as "Ìyá mi" builds instant rapport before negotiating.',
    status: 'published',
  },
];

export const baselineProverbs: ProverbIdiomItem[] = [
  {
    id: 'prov-1',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    entry_type: 'proverb',
    yoruba_text: 'Ọwọ́ ọmọdé ò tó pẹpẹ, t’àgbàlagbà ò wọ kèrègbè.',
    literal_translation:
      'A child’s hand cannot reach the high shelf, and an elder’s hand cannot fit inside a narrow gourd.',
    english_meaning:
      'Both youth and elders need one another; cooperation across generations completes what neither can do alone.',
    cultural_usage:
      'Spoken when encouraging teamwork between younger and older members of a family or community.',
    status: 'published',
  },
  {
    id: 'prov-2',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    entry_type: 'proverb',
    yoruba_text: 'Sùúrù ni baba ìwà.',
    literal_translation: 'Patience is the father of character.',
    english_meaning:
      'Patience and composure are the root of all good conduct and wisdom.',
    cultural_usage:
      'Used to calm heated situations or remind someone that enduring results require calm persistence.',
    status: 'published',
  },
  {
    id: 'prov-3',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    entry_type: 'proverb',
    yoruba_text: 'Àgbájọ ọwọ́ la fi ń sọ̀ yà.',
    literal_translation: 'It is with a gathered hand that we beat the chest.',
    english_meaning: 'Unity is strength; collective effort achieves far more than isolated work.',
    cultural_usage:
      'Commonly cited in community gatherings, family meetings, and collaborative initiatives.',
    status: 'published',
  },
  {
    id: 'prov-4',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    entry_type: 'idiom',
    yoruba_text: 'Òwe l’ẹṣin ọ̀rọ̀; bí ọ̀rọ̀ bá sọnù, òwe la fi ń wá a.',
    literal_translation:
      'A proverb is the horse of speech; when speech is lost, we use a proverb to find it.',
    english_meaning:
      'Proverbs carry conversation forward and restore clarity when ordinary words fall short.',
    cultural_usage:
      'Often spoken by an elder or speaker right before introducing a proverb to clarify a point.',
    status: 'published',
  },
];

export const baselineCulturalArticles: CulturalArticleItem[] = [
  {
    id: 'art-1',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    category: 'names',
    title: 'Ilé la ń wò kí a tó sọ ọmọ l’órúkọ: Meaning in Yorùbá Names',
    slug: 'meaning-in-yoruba-names',
    summary:
      'How Yorùbá naming traditions reflect family history, circumstances of birth, gratitude, and aspirations.',
    body: `In Yorùbá culture, a name ("Orúkọ") is never chosen at random. The saying "Ilé la ń wò kí a tó sọ ọmọ l’órúkọ" means "We look at the state of the home before naming a child."

Names fall into meaningful categories:
• Orúkọ Àmútọ̀runwá (Names brought from heaven): Given based on the circumstances of birth — such as Táíwò (first-born twin, who came to taste the world) and Kẹ́hìndé (second-born twin).
• Orúkọ Àbísọ (Given names): Reflect joy, hope, or family heritage — such as Adébáyọ̀ (the crown meets joy), Olúwafẹ́mi (God loves me), and Babátúndé (father has returned).
• Oríkì (Praise names): Poetic personal and lineage epithets that celebrate character, ancestry, and destiny.`,
    status: 'published',
  },
  {
    id: 'art-2',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    category: 'culture',
    title: 'Ìkíni: The Art and Etiquette of Yorùbá Greetings',
    slug: 'art-of-yoruba-greetings',
    summary:
      'Why Yorùbá has specific greetings for every time of day, weather, occupation, and life occasion.',
    body: `Greetings ("Ìkíni") sit at the heart of Yorùbá social life. Rather than a single all-purpose "hello", Yorùbá recognizes the activity or moment a person is experiencing:

• Ẹ kú àárọ̀ — Good morning
• Ẹ kú iṣẹ́ — Well done at your work
• Ẹ kú ọjà — Greetings at the market
• Ẹ kú àbọ̀ — Welcome back from a journey
• Ẹ kú ọjọ́ mẹ́ta — Long time no see (literally: greetings for three days)

The prefix "Ẹ kú" acknowledges the other person's presence and effort, reinforcing communal care.`,
    status: 'published',
  },
  {
    id: 'art-3',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    category: 'traditions',
    title: 'Dùndún: How the Talking Drum Speaks Yorùbá Tones',
    slug: 'dundun-talking-drum-and-tones',
    summary:
      'Discover how the tension strings of the Dùndún drum mirror the three tonal registers (Dó, Re, Mí) of spoken Yorùbá.',
    body: `Because Yorùbá is a tonal language with three pitch levels — Low (Dó), Mid (Re), and High (Mí) — rhythm and melody are built directly into speech.

The Dùndún ("talking drum") uses leather tension cords squeezed under the drummer's arm to raise or lower pitch mid-stroke. Skilled drummers ("Onílù") reproduce exact tonal contours of proverbs, greetings, and royal Oríkì, allowing listeners who understand Yorùbá tonality to "hear" spoken phrases in the music.`,
    status: 'published',
  },
  {
    id: 'art-4',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    category: 'heritage',
    title: 'Àṣọ Òkè & Adire: Woven Stories of Yorùbá Heritage',
    slug: 'aso-oke-and-adire-heritage',
    summary:
      'An introduction to traditional Yorùbá textiles, indigo dyeing, and the linguistic names behind iconic patterns.',
    body: `Textiles in Yorùbáland carry names, proverbs, and lineage prestige.

• Àṣọ Òkè ("cloth from the hinterland"): Hand-woven on narrow strip looms in towns like Ìsẹ́yìn, traditionally worn at weddings, naming ceremonies, and chieftaincy celebrations. Classic varieties include Sányán, Àlàárì, and Ẹtu.
• Àdìrẹ ("tie and dye"): Indigo-dyed cotton cloth crafted predominantly by women artisans in Abẹ́òkúta and Ìbàdàn, featuring resist-dyed motifs named after proverbs, flora, and historical events.`,
    status: 'published',
  },
];

export const baselineKnowledgeEntries: KnowledgeEntryItem[] = [
  {
    id: 'know-1',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    term: 'Ẹ ṣeun',
    english_translation: 'Thank you (polite)',
    category: 'etiquette',
    part_of_speech: 'Expression',
    tone_breakdown: 'Re • Re-Mí (ẹ ṣe-un)',
    example_yoruba: 'Ẹ ṣeun púpọ̀ fún ìrànlọ́wọ́ yín.',
    example_english: 'Thank you very much for your help.',
    cultural_note: 'Use "O ṣeun" with peers or younger people, and "Ẹ ṣeun" for elders or groups.',
    status: 'published',
  },
  {
    id: 'know-2',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    term: 'Ẹ káàbọ̀',
    english_translation: 'Welcome',
    category: 'expression',
    part_of_speech: 'Greeting',
    tone_breakdown: 'Re • Mí-Dó-Dó',
    example_yoruba: 'Ẹ káàbọ̀ sí ilé wa.',
    example_english: 'Welcome to our home.',
    cultural_note: 'Literally acknowledges the arrival ("àbọ̀") of a guest or returning family member.',
    status: 'published',
  },
  {
    id: 'know-3',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    term: 'Ọwọ́ / Ọwọ / Ọ̀wọ̀',
    english_translation: 'Hand / Broom / Respect',
    category: 'vocabulary',
    part_of_speech: 'Noun (Minimal Tone Trio)',
    tone_breakdown: 'Ọwọ́ (Re-Mí) • Ọwọ (Re-Re) • Ọ̀wọ̀ (Dó-Dó)',
    example_yoruba: 'Fọ ọwọ́ rẹ, kí o sì fi ọ̀wọ̀ bá àgbà sọ̀rọ̀.',
    example_english: 'Wash your hand, and speak to elders with respect.',
    cultural_note: 'Classic demonstration of how Yorùbá tone marks completely change word meaning.',
    status: 'published',
  },
  {
    id: 'know-4',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    term: 'Ilé',
    english_translation: 'House / Home',
    category: 'vocabulary',
    part_of_speech: 'Noun',
    tone_breakdown: 'Re-Mí (i-lé)',
    example_yoruba: 'Mo ń lọ sí ilé.',
    example_english: 'I am going home.',
    cultural_note: 'Contrast with "Ilẹ̀" (ground/earth/land, Re-Dó).',
    status: 'published',
  },
  {
    id: 'know-5',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    term: 'Ìdílé',
    english_translation: 'Family / Lineage',
    category: 'naming',
    part_of_speech: 'Noun',
    tone_breakdown: 'Dó-Mí-Mí (ì-dí-lé)',
    example_yoruba: 'Ìdílé wa ní àṣà rere.',
    example_english: 'Our family has good traditions.',
    cultural_note: 'Derived from "ìdí" (root/base) + "ilé" (house) — the root of the household.',
    status: 'published',
  },
  {
    id: 'know-6',
    language_id: DEFAULT_YORUBA_LANGUAGE_ID,
    term: 'Ẹ̀yin / Ìwọ',
    english_translation: 'You (Respectful/Plural) vs You (Singular/Peer)',
    category: 'grammar',
    part_of_speech: 'Pronoun',
    tone_breakdown: 'Ẹ̀yin (Dó-Re) • Ìwọ (Dó-Re)',
    example_yoruba: 'Ẹ̀yin ni mo ń wá, màmá.',
    example_english: 'You are the one I am looking for, ma.',
    cultural_note: 'Plural pronouns double as honorific singular forms in Yorùbá.',
    status: 'published',
  },
];
