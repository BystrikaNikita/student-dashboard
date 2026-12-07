import './ModuleCover.css'

// Module code → design token with the module colour
const MODULE_COLOR = {
  VD: '--module-visual-design',
  DS: '--module-data-statistics',
  WD: '--module-web-development',
  ID: '--module-interaction-design',
  UX: '--module-ux-research',
  MD: '--module-motion-design',
}

/*
 * The illustrations are inline SVG (from Figma) with CSS variables instead of
 * fixed colours, so they change with the theme:
 *   --cover-color  module colour (fills and lines)
 *   --cover-paper  surfaces (bg/card)
 */

function VisualDesign() {
  return (
    <svg viewBox="0 0 120 80" width="120" height="80">
      <g
        stroke="var(--cover-color)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle
          cx="39.5"
          cy="41.5"
          r="27.5"
          fill="var(--cover-color)"
          stroke="none"
        />
        <rect
          x="50"
          y="6"
          width="45"
          height="45"
          rx="6"
          fill="var(--cover-paper)"
        />
        <path
          d="M85.5 36L107 73.5H64L85.5 36Z"
          fill="var(--cover-color)"
          fillOpacity="0.55"
        />
      </g>
    </svg>
  )
}

function DataStatistics() {
  return (
    <svg viewBox="0 0 120 80" width="120" height="80">
      <g
        stroke="var(--cover-color)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect
          x="22"
          y="50"
          width="13"
          height="18"
          rx="4"
          fill="var(--cover-color)"
          fillOpacity="0.5"
        />
        <rect
          x="42"
          y="34"
          width="13"
          height="34"
          rx="4"
          fill="var(--cover-color)"
          fillOpacity="0.5"
        />
        <rect
          x="62"
          y="42"
          width="13"
          height="26"
          rx="4"
          fill="var(--cover-color)"
          fillOpacity="0.5"
        />
        <rect
          x="82"
          y="16"
          width="13"
          height="52"
          rx="4"
          fill="var(--cover-color)"
          fillOpacity="1"
        />
        <path d="M14 72H106" />
      </g>
    </svg>
  )
}

function WebDevelopment() {
  return (
    <svg viewBox="0 0 120 80" width="120" height="80">
      <g
        stroke="var(--cover-color)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect
          x="10"
          y="5"
          width="100"
          height="70"
          rx="8"
          fill="var(--cover-paper)"
        />
        <path
          d="M10 20V13a8 8 0 0 1 8-8h84a8 8 0 0 1 8 8v7Z"
          fill="var(--cover-color)"
        />
        <text
          x="60"
          y="59"
          textAnchor="middle"
          fill="var(--cover-color)"
          stroke="none"
          fontFamily="var(--font-heading)"
          fontSize="32.5"
          fontWeight="300"
          style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}
        >
          {'</>'}
        </text>
      </g>
    </svg>
  )
}

function InteractionDesign() {
  return (
    <svg viewBox="0 0 120 80" width="120" height="80">
      <g
        stroke="var(--cover-color)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect
          x="16"
          y="18"
          width="78"
          height="30"
          rx="15"
          fill="var(--cover-color)"
        />
        <rect
          x="32"
          y="31"
          width="46"
          height="5"
          rx="2.5"
          fill="var(--cover-paper)"
          stroke="none"
        />
        <path
          d="M78 38V64L85 58L90 69L95 67L90 56H99L78 38Z"
          fill="var(--cover-paper)"
        />
      </g>
    </svg>
  )
}

function UxResearch() {
  return (
    <svg viewBox="0 0 120 80" width="120" height="80">
      <g
        stroke="var(--cover-color)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle
          cx="44"
          cy="32"
          r="24"
          fill="var(--cover-color)"
          fillOpacity="0.3"
        />
        <path d="M62 50L86 74" strokeWidth="4" />
      </g>
    </svg>
  )
}

function MotionDesign() {
  return (
    <svg viewBox="0 0 120 80" width="120" height="80">
      <g
        stroke="var(--cover-color)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect
          x="14"
          y="24"
          width="22"
          height="6"
          rx="3"
          fill="var(--cover-color)"
          fillOpacity="0.5"
          stroke="none"
        />
        <rect
          x="8"
          y="38"
          width="28"
          height="6"
          rx="3"
          fill="var(--cover-color)"
          fillOpacity="0.5"
          stroke="none"
        />
        <rect
          x="14"
          y="52"
          width="22"
          height="6"
          rx="3"
          fill="var(--cover-color)"
          fillOpacity="0.5"
          stroke="none"
        />
        <circle cx="76" cy="40" r="30" fill="var(--cover-color)" />
        <path d="M68 27V53L90 40L68 27Z" fill="var(--cover-paper)" />
      </g>
    </svg>
  )
}

const ILLUSTRATION = {
  VD: VisualDesign,
  DS: DataStatistics,
  WD: WebDevelopment,
  ID: InteractionDesign,
  UX: UxResearch,
  MD: MotionDesign,
}

/**
 * Module cover: coloured area with an illustration. Purely decorative (the card
 * already names the module in text), hence aria-hidden.
 */
export default function ModuleCover({ module }) {
  const Illustration = ILLUSTRATION[module]
  return (
    <div
      className="cover"
      aria-hidden="true"
      style={{ '--cover-color': `var(${MODULE_COLOR[module]})` }}
    >
      <div className="cover__illustration">
        <Illustration />
      </div>
    </div>
  )
}
