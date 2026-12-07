// Mock data. Values come from the Figma design; missing ones are made up.

export const navigation = [
  { id: 'overview', label: 'Overzicht', icon: 'dashboard' },
  { id: 'modules', label: 'Modules', icon: 'modules' },
  { id: 'calendar', label: 'Kalender', icon: 'calendar' },
  { id: 'statistics', label: 'Statistiek', icon: 'statistics' },
]

export const activeTimer = {
  task: 'Posterreeks afwerken',
  module: 'Visual Design',
  startSeconds: 24 * 60 + 13,
  session: 2,
  startedAt: '09:12',
}

export const years = [
  {
    year: 1,
    totalCredits: 60,
    earnedCredits: 51,
    activeCredits: 9,
    activeCount: 2,
    modules: [
      {
        module: 'VD',
        name: 'Visual Design',
        type: 'Verplicht · Periode 3 · 3 sp',
        status: 'behind',
        percent: 50,
        task: {
          title: 'Posterreeks',
          date: '3 dagen te laat',
          isOverdue: true,
        },
      },
      {
        module: 'DS',
        name: 'Data & Statistiek',
        type: 'Herkansing · uit jaar 1 · 6 sp',
        status: 'behind',
        percent: 40,
        task: { title: 'Herkansing examen', date: 'vr 22 jan' },
      },
    ],
    completed: {
      count: 9,
      credits: 51,
      names: [
        'Design Basics',
        'UX Foundations',
        'Web Development 1',
        'Typografie',
        'Kleurleer',
        'Interaction Basics',
        'Frontend Basics',
        'Onderzoeksmethoden',
        'Motion Basics',
      ],
    },
  },
  {
    year: 2,
    totalCredits: 60,
    earnedCredits: 18,
    activeCredits: 24,
    activeCount: 4,
    modules: [
      {
        module: 'WD',
        name: 'Web Development 2',
        type: 'Verplicht · Periode 1 · 6 sp',
        status: 'behind',
        percent: 35,
        task: { title: 'Portfolio site', date: 'vr 4 dec' },
      },
      {
        module: 'ID',
        name: 'Interaction Design',
        type: 'Verplicht · Periode 2 · 6 sp',
        status: 'on-track',
        percent: 90,
        task: { title: 'Prototype testen', date: 'ma 7 dec' },
      },
      {
        module: 'UX',
        name: 'UX Research',
        type: 'Verplicht · Periode 2 · 3 sp',
        status: 'on-track',
        percent: 55,
        task: { title: 'Interviews analyseren', date: 'di 8 dec' },
      },
      {
        module: 'MD',
        name: 'Motion Design',
        type: 'Keuze · Periode 3 · 3 sp',
        status: 'on-track',
        percent: 20,
        task: { title: 'Storyboard', date: 'do 17 dec' },
      },
    ],
    completed: {
      count: 3,
      credits: 18,
      names: ['Frontend Basics 2', 'Design Systems', 'Toegankelijkheid'],
    },
  },
]
