import { useState } from 'react'
import Button from './Button'
import './NextStep.css'

const MOMENTS = ['vanavond', 'morgen', 'dit weekend']

/**
 * "Next step" hero. "Plan later" is a native popover.
 */
export default function NextStep({ status, task, module, detail, onStart }) {
  const [planned, setPlanned] = useState(null)

  return (
    <section className="next-step" aria-labelledby="next-step-title">
      <p className="next-step__header type-small-medium">
        Volgende stap <span className="next-step__status">{status}</span>
      </p>
      <h2 id="next-step-title" className="type-display">
        {task}
      </h2>
      <p className="next-step__detail">{detail}</p>

      <div className="next-step__actions">
        <Button icon="start" onClick={() => onStart(task, module)}>
          Start timer
        </Button>
        <Button
          variant="secondary"
          className="next-step__later"
          popoverTarget="plan-later"
        >
          Plan later
        </Button>
        <div id="plan-later" popover="auto" className="next-step__menu">
          {MOMENTS.map((m) => (
            <button
              key={m}
              type="button"
              className="type-body-medium"
              popoverTarget="plan-later"
              popoverTargetAction="hide"
              onClick={() => setPlanned(m)}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <p className="type-small next-step__confirmation" role="status">
        {planned && `Ingepland voor ${planned}.`}
      </p>
    </section>
  )
}
