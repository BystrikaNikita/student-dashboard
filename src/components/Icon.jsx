import {
  ArrowRight,
  Bell,
  Calendar,
  ChartColumn,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  ClipboardList,
  FileText,
  LayoutDashboard,
  BookOpen,
  Moon,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Sun,
  Trash2,
  TriangleAlert,
  User,
  X,
} from 'lucide-react'

// Figma name "icoon 2.0/<name>" → Lucide icon
const ICONS = {
  dashboard: LayoutDashboard,
  modules: BookOpen,
  calendar: Calendar,
  bell: Bell,
  profile: User,
  search: Search,
  arrow: ArrowRight,
  file: FileText,
  clock: Clock,
  assignment: ClipboardList,
  resit: RotateCcw,
  warning: TriangleAlert,
  statistics: ChartColumn,
  start: Play,
  pause: Pause,
  plus: Plus,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
  'chevron-down': ChevronDown,
  'chevron-up': ChevronUp,
  check: Check,
  moon: Moon,
  sun: Sun,
  trash: Trash2,
  close: X,
}

/**
 * Decorative icon (aria-hidden): the surrounding button or link carries the text
 * or aria-label. `size` is in px as in Figma (20 or 16) and is converted to rem
 * so the icon scales with the user's font size.
 */
export default function Icon({ name, size = 20, ...rest }) {
  const Component = ICONS[name]
  return (
    <Component
      size={`${size / 16}rem`}
      strokeWidth={1.67}
      aria-hidden="true"
      focusable="false"
      {...rest}
    />
  )
}
