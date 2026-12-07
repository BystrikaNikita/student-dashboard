import { slugify } from '../utils/format'
import Icon from './Icon'
import './CompletedModules.css'

const PREVIEW = 2 // tiles visible while collapsed
const FEW = 4 // up to this many, one free card width is enough to stay on the row

/**
 * Completed modules of one year. Expand/collapse is a native <details> used as a
 * toggle; CSS :has() shows the other tiles, so the button stays below the list.
 */
export default function CompletedModules({ modules }) {
  const credits = modules.reduce((sum, m) => sum + m.credits, 0)
  const hasMore = modules.length > PREVIEW
  const size = modules.length <= FEW ? 'few' : 'many'

  return (
    <section className="completed" data-size={size}>
      <div className="completed__header">
        <h3 className="type-body-strong">Afgerond</h3>
        <p className="type-small completed__total">
          {modules.length} modules · {credits} sp
        </p>
      </div>

      <ul className="completed__grid">
        {modules.map((m) => (
          <li key={m.name}>
            <a
              className="completed__tile"
              href={`#/modules/${slugify(m.name)}`}
            >
              <span className="completed__check" aria-hidden="true">
                <Icon name="check" size={16} />
              </span>
              <span>
                <span className="completed__name type-body-strong">
                  {m.name}
                </span>
                <span className="completed__meta type-small">
                  <span className="completed__passed">Behaald</span> ·{' '}
                  {m.credits} sp · {m.grade}/20
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      {hasMore && (
        <details className="completed__toggle">
          <summary className="type-small-medium">
            <span className="completed__more">Toon alle {modules.length}</span>
            <span className="completed__less">Toon minder</span>
            <Icon name="chevron-down" size={16} />
          </summary>
        </details>
      )}
    </section>
  )
}
