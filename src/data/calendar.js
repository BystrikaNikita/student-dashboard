// Mock data for the calendar page. Week 10 comes from the Figma frame "Kalender".

export const now = { date: '2026-11-17', time: '16:24' }

/** Monday of week 10; other weeks are counted from here. */
export const baseWeek = { number: 10, monday: '2026-11-16' }

export const weekNumbers = [8, 9, 10, 11, 12]

// Weekly timetable: day 0 = Monday
const lesson = (day, start, end, title, detail) => ({
  day,
  start,
  end,
  title,
  detail,
  kind: 'lesson',
})

export const timetable = [
  lesson(0, '10:00', '12:00', 'Web Development 2', 'A.1.04'),
  lesson(1, '10:45', '12:45', 'Visual Design', 'Les · B.2.07'),
  lesson(1, '13:45', '15:45', 'Motion Design', 'Labo · C.0.15'),
  lesson(2, '08:30', '10:30', 'UX Research', 'Les · A.2.10'),
  lesson(3, '08:30', '10:30', 'Visual Design', 'Labo · C.0.15'),
  lesson(3, '13:00', '15:00', 'Interaction Design', 'Les · B.1.02'),
  lesson(4, '09:00', '11:00', 'Data & Statistiek', 'Les · A.0.01'),
]

const block = (id, date, start, end, title, detail, kind = 'planned') => ({
  id,
  date,
  start,
  end,
  title,
  detail,
  kind,
})

export const studyBlocks = [
  block(
    'b1',
    '2026-11-16',
    '14:00',
    '15:30',
    'JS-oefeningen',
    '1u 30m',
    'done',
  ),
  block(
    'b2',
    '2026-11-17',
    '16:00',
    '18:00',
    'Posterreeks',
    'Loopt · 00:24 / 2u',
    'running',
  ),
  block('b3', '2026-11-18', '13:00', '16:00', 'Regressie', 'Gepland · 3u'),
  block(
    'b4',
    '2026-11-19',
    '16:00',
    '18:00',
    'Dashboard prototype',
    'Gepland · 2u',
  ),
  block(
    'b5',
    '2026-11-20',
    '13:30',
    '16:00',
    'Dashboard prototype',
    'Gepland · 2u 30m',
  ),
  block('b6', '2026-11-21', '10:00', '11:30', 'Interviews', '1u 30m'),
]

export const deadlines = [
  { date: '2026-11-14', title: 'Posterreeks', kind: 'overdue' },
  { date: '2026-11-18', title: 'JS-oefeningen', kind: 'deadline' },
  { date: '2026-11-20', title: 'Regressie (herk.)', kind: 'resit' },
  { date: '2026-11-24', title: 'Prototype', kind: 'deadline' },
  { date: '2026-11-26', title: 'Storyboard', kind: 'deadline' },
]

export const unplannedTasks = [
  {
    id: 'u1',
    title: 'Eindpresentatie',
    detail: 'Visual Design · di 15 dec · ± 6u',
  },
  {
    id: 'u2',
    title: 'Examen Web Dev 2',
    detail: 'Web Development 2 · di 12 jan · ± 10u',
  },
]
