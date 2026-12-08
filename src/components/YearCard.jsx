import CompletedModules from './CompletedModules'
import Icon from './Icon'
import ModuleCard from './ModuleCard'
import './YearCard.css'

/**
 * Year card: expand/collapse with native <details>. No JS state needed; the
 * height animates via ::details-content + interpolate-size (see YearCard.css).
 */
export default function YearCard({
  year,
  totalCredits,
  earnedCredits,
  activeCredits,
  activeCount,
  modules,
  completed,
  defaultOpen = false,
  timer,
}) {
  const open = totalCredits - earnedCredits - activeCredits
  return (
    <details className="year-card" open={defaultOpen}>
      <summary className="year-card__header">
        <div className="year-card__label">
          <h2 className="type-h2">Jaar {year}</h2>
          <p className="type-small year-card__meta">
            {earnedCredits} / {totalCredits} sp · {activeCount} bezig ·{' '}
            {completed.length} afgerond
          </p>
        </div>

        <div className="year-card__progress">
          <div
            className="year-card__bar"
            role="img"
            aria-label={`${earnedCredits} van ${totalCredits} studiepunten behaald, ${activeCredits} bezig`}
          >
            {earnedCredits > 0 && (
              <span style={{ flexGrow: earnedCredits }} data-kind="earned" />
            )}
            <span style={{ flexGrow: activeCredits }} data-kind="active" />
            <span style={{ flexGrow: open }} data-kind="open" />
          </div>
          <p className="type-small year-card__credits">
            {earnedCredits} / {totalCredits} sp
          </p>
        </div>

        <span className="year-card__button" aria-hidden="true">
          <Icon name="chevron-down" size={20} />
        </span>
      </summary>

      <div className="year-card__grid">
        {modules.map((m) => (
          <ModuleCard key={m.name} {...m} timer={timer} />
        ))}
        {completed.length > 0 && <CompletedModules modules={completed} />}
      </div>
    </details>
  )
}
