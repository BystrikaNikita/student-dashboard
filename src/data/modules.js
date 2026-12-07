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
    completed: [
      { name: 'Design Basics', credits: 6, grade: 16 },
      { name: 'UX Foundations', credits: 6, grade: 15 },
      { name: 'Web Development 1', credits: 6, grade: 14 },
      { name: 'Typografie', credits: 6, grade: 17 },
      { name: 'Fotografie', credits: 6, grade: 13 },
      { name: 'Programmeren 1', credits: 6, grade: 12 },
      { name: 'Digitale media', credits: 6, grade: 15 },
      { name: 'Communicatie', credits: 6, grade: 14 },
      { name: 'Projectweek', credits: 3, grade: 16 },
    ],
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
    completed: [
      { name: 'Frontend Basics 2', credits: 6, grade: 15 },
      { name: 'Design Systems', credits: 6, grade: 16 },
      { name: 'Toegankelijkheid', credits: 6, grade: 14 },
    ],
  },
]
