import Button from '../components/Button'
import Icon from '../components/Icon'
import IconButton from '../components/IconButton'
import ModuleCard from '../components/ModuleCard'
import Sidebar from '../components/Sidebar'
import ThemeToggle from '../components/ThemeToggle'
import YearCard from '../components/YearCard'
import { years, navigation } from '../data/modules'
import {
  iconNames,
  colorFamilies,
  colorTokens,
  radiusTokens,
  spaceTokens,
  textStyles,
} from '../data/tokens'
import './Styleguide.css'

const SECTIONS = [
  ['colors', 'Kleur'],
  ['typography', 'Typografie'],
  ['spacing', 'Ruimte & radius'],
  ['icons', 'Iconen'],
  ['buttons', 'Knoppen'],
  ['cards', 'Kaarten'],
  ['navigation', 'Navigatie'],
]

function Swatch({ variable }) {
  return (
    <div className="swatch">
      <span
        className="swatch__color"
        style={{ background: `var(${variable})` }}
        aria-hidden="true"
      />
      <code className="type-small">{variable.replace('--', '')}</code>
    </div>
  )
}

export default function Styleguide() {
  return (
    <div className="sg">
      <header className="sg__header">
        <div>
          <h1 className="type-h1">Style guide</h1>
          <p className="type-body sg__intro">
            Alle tokens en componenten uit het Figma design system. Wissel het
            thema met de thema-knop om licht en donker te vergelijken.
          </p>
        </div>
        <div className="sg__actions">
          <ThemeToggle />
          <a className="sg__back type-body-strong" href="#/">
            Naar de app
            <Icon name="arrow" size={16} />
          </a>
        </div>
      </header>

      <div className="sg__body">
        <nav className="sg__toc" aria-label="Onderdelen">
          <ul>
            {SECTIONS.map(([id, label]) => (
              <li key={id}>
                <a className="type-body-medium" href={`#${id}`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <main className="sg__main">
          {/* ───────── Colors ───────── */}
          <section
            className="sg__section"
            id="colors"
            aria-labelledby="h-colors"
          >
            <h2 className="type-h2" id="h-colors">
              Kleur
            </h2>

            <h3 className="type-body-strong">Design tokens (Licht / Donker)</h3>
            <p className="type-small sg__note">
              Semantische namen die naar een base token verwijzen. Componenten
              gebruiken alleen deze.
            </p>
            {Object.entries(colorTokens).map(([group, names]) => (
              <div key={group}>
                <h4 className="type-label sg__label">{group}</h4>
                <div className="swatches">
                  {names.map((n) => (
                    <Swatch key={n} variable={`--${n}`} />
                  ))}
                </div>
              </div>
            ))}

            <h3 className="type-body-strong">Base tokens</h3>
            <p className="type-small sg__note">
              Ruwe kleurwaarden, genoemd op lichtheid (010 = bijna wit, 990 =
              bijna zwart). Niet direct in componenten gebruiken.
            </p>
            {Object.entries(colorFamilies).map(([family, steps]) => (
              <div key={family}>
                <h4 className="type-label sg__label">{family}</h4>
                <div className="swatches swatches--small">
                  {steps.map((s) => (
                    <Swatch key={s} variable={`--color-${family}-${s}`} />
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* ───────── Typography ───────── */}
          <section
            className="sg__section"
            id="typography"
            aria-labelledby="h-typography"
          >
            <h2 className="type-h2" id="h-typography">
              Typografie
            </h2>
            <p className="type-small sg__note">
              Bricolage Grotesque voor koppen en cijfers, Inter voor de rest.
            </p>
            <dl className="type-rows">
              {textStyles.map((t) => (
                <div className="type-row" key={t.className}>
                  <dt className="type-small-medium">{t.name}</dt>
                  <dd className={t.className}>{t.sample}</dd>
                  <dd className="type-small sg__note">
                    {t.spec} · <code>.{t.className}</code>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ───────── Spacing & radius ───────── */}
          <section
            className="sg__section"
            id="spacing"
            aria-labelledby="h-spacing"
          >
            <h2 className="type-h2" id="h-spacing">
              Ruimte &amp; radius
            </h2>
            <h3 className="type-body-strong">Ruimte (4/8-raster)</h3>
            <ul className="spacing">
              {spaceTokens.map((r) => (
                <li key={r}>
                  <code className="type-small-medium">ruimte-{r}</code>
                  <span
                    className="spacing__bar"
                    style={{ inlineSize: `var(--space-${r})` }}
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>

            <h3 className="type-body-strong">Radius</h3>
            <ul className="radii">
              {radiusTokens.map((r) => (
                <li key={r}>
                  <span
                    className="radii__box"
                    style={{ borderRadius: `var(--radius-${r})` }}
                    aria-hidden="true"
                  />
                  <code className="type-small-medium">radius-{r}</code>
                </li>
              ))}
            </ul>

            <h3 className="type-body-strong">Maat tokens (Desktop / Mobiel)</h3>
            <p className="type-small sg__note">
              Zelfde naam, andere waarde per apparaat. Verklein het venster tot
              onder 48rem en kijk hoe de balken krimpen.
            </p>
            <ul className="spacing">
              {[
                'page-margin',
                'card-padding',
                'card-space',
                'section-space',
              ].map((m) => (
                <li key={m}>
                  <code className="type-small-medium">{m}</code>
                  <span
                    className="spacing__bar"
                    style={{ inlineSize: `var(--${m})` }}
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>
          </section>

          {/* ───────── Icons ───────── */}
          <section className="sg__section" id="icons" aria-labelledby="h-icons">
            <h2 className="type-h2" id="h-icons">
              Iconen
            </h2>
            <p className="type-small sg__note">
              Lucide, 1.25rem (1rem in kleine knoppen). Kleur volgt de
              tekstkleur.
            </p>
            <ul className="icons">
              {iconNames.map((n) => (
                <li key={n}>
                  <Icon name={n} size={20} />
                  <code className="type-small">{n}</code>
                </li>
              ))}
            </ul>
          </section>

          {/* ───────── Buttons ───────── */}
          <section
            className="sg__section"
            id="buttons"
            aria-labelledby="h-buttons"
          >
            <h2 className="type-h2" id="h-buttons">
              Knoppen
            </h2>
            <p className="type-small sg__note">
              Hover, klik en tab om rust, hover, ingedrukt en focus te zien.
            </p>

            <h3 className="type-body-strong">Knop</h3>
            <div className="sg__row">
              <Button icon="start">Start timer</Button>
              <Button variant="secondary">Annuleren</Button>
            </div>

            <h3 className="type-body-strong">Icoonknop</h3>
            <div className="sg__row">
              <IconButton icon="start" label="Start timer voor Posterreeks" />
              <IconButton
                variant="soft"
                icon="start"
                label="Start timer voor JavaScript-oefeningen"
              />
            </div>

            <h3 className="type-body-strong">Thema-knop</h3>
            <div className="sg__row">
              <ThemeToggle />
            </div>
          </section>

          {/* ───────── Cards ───────── */}
          <section className="sg__section" id="cards" aria-labelledby="h-cards">
            <h2 className="type-h2" id="h-cards">
              Kaarten
            </h2>

            <h3 className="type-body-strong">
              Modulekaart — alle omslagen en statussen
            </h3>
            <div className="card-grid">
              {[...years[0].modules, ...years[1].modules].map((m) => (
                <ModuleCard key={m.name} {...m} />
              ))}
            </div>

            <h3 className="type-body-strong">Jaarkaart (in-/uitklappen)</h3>
            <div className="sg__stack">
              <YearCard {...years[0]} defaultOpen />
              <YearCard {...years[1]} />
            </div>
          </section>

          {/* ───────── Navigation ───────── */}
          <section
            className="sg__section"
            id="navigation"
            aria-labelledby="h-navigation"
          >
            <h2 className="type-h2" id="h-navigation">
              Navigatie
            </h2>
            <p className="type-small sg__note">
              Zijbalk: beweeg over de rechterrand voor de in-/uitklapknop.
            </p>
            <div className="sg__sidebar">
              <Sidebar items={navigation} active="overview" />
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
