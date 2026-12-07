// Mock data for the module pages. Visual Design comes from the Figma frame
// "Module · Visual Design"; the other modules are made up.
import { slugify } from '../utils/format'

const MONTHS = [
  'jan',
  'feb',
  'mrt',
  'apr',
  'mei',
  'jun',
  'jul',
  'aug',
  'sep',
  'okt',
  'nov',
  'dec',
]
const DAYS = ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo']

export const CURRENT_WEEK = 10

/** "10 – 14 nov"; week 9 starts on 10 November, as in the design. */
const weekRange = (number) => {
  const from = new Date(2026, 10, 10 + (number - 9) * 7)
  const to = new Date(2026, 10, 14 + (number - 9) * 7)
  const start =
    from.getMonth() === to.getMonth()
      ? from.getDate()
      : `${from.getDate()} ${MONTHS[from.getMonth()]}`
  return `${start} – ${to.getDate()} ${MONTHS[to.getMonth()]}`
}

const item = (type, format, title, meta, material, today = false) => ({
  type,
  format,
  title,
  meta,
  material,
  today,
})

const defaultItems = (topic) => [
  item('theory', 'Hoorcollege', topic, '2u · op de campus', 'Slides (PDF)'),
  item('practice', 'Labo', `Oefeningen: ${topic}`, '2u · labo', 'Opdracht'),
  item(
    'self',
    '± 1u',
    `Lezen: ${topic}`,
    'Voor de volgende les',
    'Tekst (PDF)',
  ),
]

/** `special` replaces the generated items of a week. */
const createWeeks = (topics, special = {}) =>
  topics.map((topic, i) => ({
    number: i + 1,
    topic,
    range: weekRange(i + 1),
    items: (special[i + 1] ?? defaultItems(topic)).map((it, j) => ({
      ...it,
      id: `${slugify(topic)}-${j}`,
    })),
  }))

/** [planned, done] in hours, Monday first */
const hoursPerDay = (values) =>
  values.map(([planned, done], i) => ({ day: DAYS[i], planned, done }))

const task = (day, month, title, detail, kind, due) => ({
  id: slugify(title),
  day,
  month,
  title,
  detail,
  kind,
  due,
})

const createModule = (data) => [slugify(data.name), data]

export const moduleDetails = Object.fromEntries([
  createModule({
    name: 'Visual Design',
    year: 1,
    credits: 3,
    behind: true,
    hoursDone: 14.4,
    work: '± 9u 40m werk',
    nextBlock: 'Wo 18 · 14:00 – 16:00',
    evaluation: 'Portfolio + presentatie · 15 jan',
    about:
      'Je leert hoe je met typografie, kleur en compositie een duidelijke boodschap maakt. In elke labo werk je verder aan je posterreeks.',
    goals: [
      'Je kiest letters die passen bij je boodschap',
      'Je bouwt een poster op met een grid',
      'Je geeft en verwerkt feedback',
    ],
    weeks: createWeeks(
      [
        'Kennismaking',
        'Gestaltwetten',
        'Schetsen',
        'Vorm & ritme',
        'Beeldtaal',
        'Fotografie',
        'Iconen',
        'Hiërarchie',
        'Kleur & contrast',
        'Typografie',
        'Compositie & grid',
        'Beeld en tekst combineren',
      ],
      {
        10: [
          item(
            'theory',
            'Hoorcollege',
            'Typografie in posters',
            'Di 17 nov · 10:45 – 12:45 · B.2.07',
            'Slides (PDF)',
            true,
          ),
          item(
            'practice',
            'Labo',
            'Posterreeks: schetsen & feedback',
            'Do 19 nov · 08:30 – 10:30 · C.0.15',
            'Opdracht',
          ),
          item(
            'self',
            '± 1u',
            'Lezen: hoofdstuk 4 – Grid systemen',
            'Voor de les van week 11',
            'Tekst (PDF)',
          ),
        ],
      },
    ),
    week: hoursPerDay([
      [0, 0],
      [2, 0.4],
      [0, 0],
      [1, 0],
      [0, 0],
      [1, 0],
      [0, 0],
    ]),
    tasks: [
      task(
        '14',
        'nov',
        'Posterreeks afwerken',
        'Opdracht · ± 2u',
        'overdue',
        '3 dagen te laat',
      ),
      task(
        '15',
        'dec',
        'Eindpresentatie',
        'Presentatie · ± 6u · nog niet ingepland',
        'deadline',
        'over 4 weken',
      ),
      task(
        '2',
        'nov',
        'Moodboard',
        'Ingediend · 1u 40m gewerkt',
        'done',
        'ingediend',
      ),
    ],
  }),
  createModule({
    name: 'Data & Statistiek',
    year: 1,
    credits: 6,
    behind: true,
    hoursDone: 41,
    nextBlock: 'Wo 18 · 13:00 – 16:00',
    evaluation: 'Schriftelijk examen · 22 jan',
    about:
      'Je leert data verzamelen, samenvatten en kritisch interpreteren. Elke week oefen je op echte datasets.',
    goals: [
      'Je kiest de juiste maat en grafiek',
      'Je voert een regressieanalyse uit',
      'Je legt resultaten helder uit',
    ],
    weeks: createWeeks([
      'Soorten data',
      'Grafieken',
      'Centrummaten',
      'Spreiding',
      'Kansrekenen',
      'Normale verdeling',
      'Steekproeven',
      'Betrouwbaarheid',
      'Correlatie',
      'Regressie',
      'Hypothesetoetsen',
      'Herhaling',
    ]),
    week: hoursPerDay([
      [0, 0],
      [0, 0],
      [3, 0],
      [0, 0],
      [2, 0],
      [0, 0],
      [0, 0],
    ]),
    tasks: [
      task(
        '20',
        'nov',
        'Regressie-opdracht',
        'Opdracht · ± 3u',
        'deadline',
        'over 3 dagen',
      ),
      task(
        '22',
        'jan',
        'Herkansing examen',
        'Examen · ± 20u',
        'deadline',
        'over 9 weken',
      ),
    ],
  }),
  createModule({
    name: 'Web Development 2',
    year: 2,
    credits: 6,
    behind: true,
    hoursDone: 52,
    nextBlock: 'Do 19 · 16:00 – 18:00',
    evaluation: 'Project + mondeling · 12 jan',
    about:
      'Je bouwt interactieve webapplicaties met moderne JavaScript en React, met oog voor toegankelijkheid.',
    goals: [
      'Je werkt met componenten en state',
      'Je haalt data op uit een API',
      'Je bouwt toegankelijke interfaces',
    ],
    weeks: createWeeks([
      'Herhaling JavaScript',
      'Modules',
      'DOM',
      'Asynchroon werken',
      'API’s',
      'Tooling',
      'React: componenten',
      'React: state',
      'React: effects',
      'Routing',
      'Formulieren',
      'Deployen',
    ]),
    week: hoursPerDay([
      [2, 1.5],
      [0, 0],
      [0, 0],
      [2, 0],
      [2.5, 0],
      [0, 0],
      [0, 0],
    ]),
    tasks: [
      task(
        '18',
        'nov',
        'JavaScript-oefeningen',
        'Opdracht · ± 1u 30m',
        'deadline',
        'morgen',
      ),
      task(
        '4',
        'dec',
        'Portfolio site',
        'Project · ± 12u',
        'deadline',
        'over 2 weken',
      ),
    ],
  }),
  createModule({
    name: 'Interaction Design',
    year: 2,
    credits: 6,
    behind: false,
    hoursDone: 96,
    nextBlock: 'Vr 20 · 13:30 – 16:00',
    evaluation: 'Prototype + verslag · 18 jan',
    about:
      'Je ontwerpt flows en prototypes, test ze met gebruikers en verbetert ze stap voor stap.',
    goals: [
      'Je maakt een klikbaar prototype',
      'Je test met echte gebruikers',
      'Je onderbouwt ontwerpkeuzes',
    ],
    weeks: createWeeks([
      'Mensgericht ontwerpen',
      'User flows',
      'Wireframes',
      'Informatiearchitectuur',
      'Patronen',
      'Prototyping',
      'Microinteracties',
      'Feedback & states',
      'Toegankelijkheid',
      'Usability testen',
      'Itereren',
      'Presenteren',
    ]),
    week: hoursPerDay([
      [0, 0],
      [0, 0],
      [0, 0],
      [2, 0],
      [2.5, 0],
      [0, 0],
      [0, 0],
    ]),
    tasks: [
      task(
        '7',
        'dec',
        'Prototype testen',
        'Opdracht · ± 4u',
        'deadline',
        'over 3 weken',
      ),
    ],
  }),
  createModule({
    name: 'UX Research',
    year: 2,
    credits: 3,
    behind: false,
    hoursDone: 38,
    nextBlock: 'Za 21 · 10:00 – 11:30',
    evaluation: 'Onderzoeksrapport · 14 jan',
    about:
      'Je leert onderzoeksvragen stellen, interviews afnemen en inzichten vertalen naar ontwerpadvies.',
    goals: [
      'Je bereidt een interview voor',
      'Je analyseert kwalitatieve data',
      'Je formuleert heldere inzichten',
    ],
    weeks: createWeeks([
      'Onderzoeksvragen',
      'Deskresearch',
      'Doelgroepen',
      'Interviews',
      'Observatie',
      'Enquêtes',
      'Persona’s',
      'Journey maps',
      'Coderen',
      'Analyseren',
      'Inzichten',
      'Rapporteren',
    ]),
    week: hoursPerDay([
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      [1.5, 0],
      [0, 0],
    ]),
    tasks: [
      task(
        '8',
        'dec',
        'Interviews analyseren',
        'Verslag · ± 5u',
        'deadline',
        'over 3 weken',
      ),
    ],
  }),
  createModule({
    name: 'Motion Design',
    year: 2,
    credits: 3,
    behind: false,
    hoursDone: 19,
    nextBlock: 'Di 24 · 16:00 – 18:00',
    evaluation: 'Showreel · 20 jan',
    about:
      'Je brengt ontwerpen tot leven met timing, easing en vertellende animaties.',
    goals: [
      'Je past animatieprincipes toe',
      'Je maakt een storyboard',
      'Je exporteert voor web',
    ],
    weeks: createWeeks([
      'De 12 principes',
      'Timing',
      'Easing',
      'Keyframes',
      'Vormen',
      'Typografie in beweging',
      'Overgangen',
      'Geluid',
      'Verhaal',
      'Storyboard',
      'Animatic',
      'Exporteren',
    ]),
    week: hoursPerDay([
      [0, 0],
      [2, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
    ]),
    tasks: [
      task(
        '17',
        'dec',
        'Storyboard',
        'Opdracht · ± 3u',
        'deadline',
        'over 4 weken',
      ),
    ],
  }),
])

/** Study hours per credit, used for the norm. */
export const HOURS_PER_CREDIT = 27

// Months of this academic year in order, to sort tasks by deadline
const ORDER = ['sep', 'okt', 'nov', 'dec', 'jan', 'feb']
const sortKey = (t) => ORDER.indexOf(t.month) * 100 + Number(t.day)

/** Open tasks of all modules, nearest (or longest overdue) first. */
export const upcomingTasks = Object.values(moduleDetails)
  .flatMap((m) => m.tasks.map((t) => ({ ...t, module: m.name })))
  .filter((t) => t.kind !== 'done')
  .sort((a, b) => sortKey(a) - sortKey(b))
