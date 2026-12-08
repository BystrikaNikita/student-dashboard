// Mock data for the statistics page (Figma frame "Statistiek").

// [week, planned hours, done hours]
export const studyWeeks = [
  [4, 9, 7.5],
  [5, 10, 8],
  [6, 10, 25 / 3],
  [7, 11, 7],
  [8, 12, 55 / 6],
  [9, 9, 7.5],
  [10, 12.5, 1.5],
].map(([week, planned, done]) => ({ week, planned, done }))

export const ranges = [
  { id: 'semester', label: 'Semester 1', weeks: 7 },
  { id: 'month', label: 'Laatste 4 weken', weeks: 4 },
  { id: 'week', label: 'Deze week', weeks: 1 },
]

export const keyFigures = {
  modulesOnTrack: 3,
  modulesTotal: 6,
  tasksOnTime: 7,
  tasksTotal: 9,
  tasksLate: 2,
}

export const HOURS_PER_CREDIT = 27

export const moduleTime = [
  { name: 'Visual Design', credits: 3, hours: 14, behind: true },
  { name: 'Data & Statistiek', credits: 6, hours: 22, behind: true },
  { name: 'Web Development 2', credits: 6, hours: 31, behind: true },
  { name: 'Interaction Design', credits: 6, hours: 64 },
  { name: 'UX Research', credits: 3, hours: 38 },
  { name: 'Motion Design', credits: 6, hours: 90 },
]

export const insight = {
  title: 'Web Development 2 loopt het meest achter',
  text: '31u van ± 162u gestudeerd. Met 2 blokken van 2u per week haal je de norm tegen januari.',
  action: 'Plan 2 studieblokken',
}

export const credits = { earned: 51, active: 30, total: 180 }
