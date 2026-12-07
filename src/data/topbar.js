// Mock data for the top bar: notifications, user and search.

export const user = {
  name: 'Nikita Bystrika',
  program: 'Bachelor MCT · Jaar 2',
}

export const notifications = [
  {
    id: 'm1',
    kind: 'overdue',
    icon: 'warning',
    text: 'Posterreeks is 3 dagen te laat. Plan vandaag een blok van ± 2u.',
    time: '1 u geleden',
    isRead: false,
  },
  {
    id: 'm2',
    kind: 'lesson',
    icon: 'calendar',
    text: 'Nieuwe les: Motion Design, do 19 nov · 08:30 in C.0.15.',
    time: '3 u geleden',
    isRead: false,
  },
  {
    id: 'm3',
    kind: 'resit',
    icon: 'resit',
    text: 'Inschrijving herkansing Data & Statistiek is open tot 15 dec.',
    time: 'Gisteren',
    isRead: true,
  },
]

export const searchIndex = [
  {
    kind: 'module',
    id: 'm-vd',
    title: 'Visual Design',
    sub: 'Module · 3 sp · 50% gedaan',
    icon: 'modules',
    href: '#/modules/visual-design',
  },
  {
    kind: 'module',
    id: 'm-ds',
    title: 'Data & Statistiek',
    sub: 'Module · 6 sp · 40% gedaan',
    icon: 'modules',
    href: '#/modules/data-statistiek',
  },
  {
    kind: 'module',
    id: 'm-id',
    title: 'Interaction Design',
    sub: 'Module · 6 sp · 60% gedaan',
    icon: 'modules',
    href: '#/modules/interaction-design',
  },
  {
    kind: 'task',
    id: 't-poster',
    title: 'Posterreeks afwerken',
    sub: 'Visual Design · ± 2u werk',
    meta: '3 dagen te laat',
    metaTone: 'overdue',
    icon: 'assignment',
    href: '#/modules/visual-design',
  },
  {
    kind: 'task',
    id: 't-herkansing',
    title: 'Herkansing examen',
    sub: 'Data & Statistiek · ± 3u werk',
    meta: 'vr 22 jan',
    icon: 'assignment',
    href: '#/modules/data-statistiek',
  },
  {
    kind: 'task',
    id: 't-portfolio',
    title: 'Portfolio site',
    sub: 'Web Development 2 · ± 4u werk',
    meta: 'vr 4 dec',
    icon: 'assignment',
    href: '#/modules/web-development-2',
  },
  {
    kind: 'lesson',
    id: 'l-vd',
    title: 'Visual Design – les',
    sub: 'Vandaag 10:45 – 12:45 · B.2.07',
    meta: 'over 25 min',
    metaTone: 'primary',
    icon: 'calendar',
    href: '#/calendar',
  },
]

export const recentSearches = [
  'Posterreeks',
  'Herkansing examen',
  'Portfolio site',
]

export const quickLinks = [
  {
    id: 'overdue',
    href: '#/overview',
    title: 'Te laat',
    sub: '1 taak · Posterreeks',
    icon: 'warning',
    tone: 'overdue',
  },
  {
    id: 'deadlines',
    href: '#/calendar',
    title: 'Deadlines deze week',
    sub: '3 taken · ± 6u 30m',
    icon: 'calendar',
    tone: 'deadline',
  },
  {
    id: 'resits',
    href: '#/modules/data-statistiek',
    title: 'Herkansingen',
    sub: '1 examen · vr 22 jan',
    icon: 'resit',
    tone: 'resit',
  },
]

export const searchModules = [
  { name: 'Visual Design', credits: 3, percent: 50, status: 'behind' },
  { name: 'Data & Statistiek', credits: 6, percent: 40, status: 'behind' },
  { name: 'Interaction Design', credits: 6, percent: 90, status: 'on-track' },
]
