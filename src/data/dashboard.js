// Mock data for the overview page. Week 10, modules, calendar and tasks come from
// Figma (frame "Dashboard"); week 8, week 9 and the semester are made up.

export const today = '2026-11-17'

export const nextStep = {
  status: '3 dagen te laat',
  task: 'Posterreeks afwerken',
  module: 'Visual Design',
  detail:
    'Visual Design · ± 2u werk · daarna: JavaScript-oefeningen (wo 18 nov)',
}

// Study time in hours: [label, full name, planned, done]
const series = (rows) =>
  rows.map(([label, name, planned, done]) => ({
    label,
    name,
    planned,
    done,
  }))

const week = (values) =>
  series(
    [
      ['Ma', 'Maandag'],
      ['Di', 'Dinsdag'],
      ['Wo', 'Woensdag'],
      ['Do', 'Donderdag'],
      ['Vr', 'Vrijdag'],
      ['Za', 'Zaterdag'],
      ['Zo', 'Zondag'],
    ].map((day, i) => [...day, ...values[i]]),
  )

export const periods = [
  {
    id: 'w10',
    label: 'Week 10',
    current: 'Di',
    points: week([
      [1.5, 1],
      [2, 0.5],
      [3, 0],
      [2, 0],
      [2.5, 0],
      [1.5, 0],
      [0, 0],
    ]),
  },
  {
    id: 'w9',
    label: 'Week 9',
    points: week([
      [2, 2],
      [2, 1.5],
      [3, 2.5],
      [1.5, 1.5],
      [2, 1],
      [2, 2],
      [0, 0.5],
    ]),
  },
  {
    id: 'w8',
    label: 'Week 8',
    points: week([
      [1, 0.5],
      [2.5, 2.5],
      [2, 1],
      [3, 3],
      [1, 0],
      [2, 1],
      [1, 1],
    ]),
  },
  {
    id: 'semester',
    label: 'Semester',
    current: '10',
    points: series(
      [
        [10, 9],
        [12, 11],
        [12, 8],
        [14, 13],
        [13, 13],
        [15, 10],
        [8, 6],
        [12.5, 9.5],
        [13.5, 11],
        [12.5, 1.5],
      ].map(([planned, done], i) => [
        String(i + 1),
        `Week ${i + 1}`,
        planned,
        done,
      ]),
    ),
  },
]

const createCard = (module, name, type, percent, title, date, extra = {}) => ({
  module,
  name,
  type,
  percent,
  status: 'on-track',
  task: { title, date },
  ...extra,
})

export const dashboardModules = [
  createCard(
    'VD',
    'Visual Design',
    'Verplicht · Periode 3 · 3 sp',
    50,
    'Posterreeks',
    '3 dagen te laat',
    {
      status: 'behind',
      task: { title: 'Posterreeks', date: '3 dagen te laat', isOverdue: true },
    },
  ),
  createCard(
    'DS',
    'Data & Statistiek',
    'Herkansing · uit jaar 1 · 6 sp',
    40,
    'Herkansing examen',
    'vr 22 jan',
    { status: 'behind' },
  ),
  createCard(
    'WD',
    'Web Development 2',
    'Verplicht · Periode 1 · 6 sp',
    35,
    'Portfolio site',
    'vr 4 dec',
    { status: 'behind' },
  ),
  createCard(
    'ID',
    'Interaction Design',
    'Verplicht · Path UX · 6 sp',
    90,
    'Usability test',
    'do 10 dec',
  ),
  createCard(
    'UX',
    'UX Research',
    'Verplicht · Path UX · 3 sp',
    55,
    'Interviewverslag',
    'ma 7 dec',
  ),
  createCard(
    'MD',
    'Motion Design',
    'Keuze · Path Creative · 6 sp',
    70,
    'Animatie loop',
    'wo 16 dec',
  ),
]

export const calendarMarks = {
  '2026-11-14': 'overdue',
  '2026-11-18': 'deadline',
  '2026-11-20': 'resit',
  '2026-11-24': 'deadline',
  '2026-11-26': 'deadline',
}

export const tasks = [
  {
    id: 't1',
    kind: 'overdue',
    day: '14',
    month: 'nov',
    title: 'Posterreeks afwerken',
    module: 'Visual Design',
    sub: 'Visual Design · opdracht',
    duration: '± 2u',
  },
  {
    id: 't2',
    kind: 'deadline',
    day: '18',
    month: 'nov',
    title: 'JavaScript-oefeningen',
    module: 'Web Development 2',
    sub: 'Web Development 2 · opdracht',
    duration: '± 1u 30m',
  },
  {
    id: 't3',
    kind: 'resit',
    day: '20',
    month: 'nov',
    title: 'Regressie-opdracht',
    module: 'Data & Statistiek',
    sub: 'Data & Statistiek · herkansing',
    duration: '± 3u',
  },
]
