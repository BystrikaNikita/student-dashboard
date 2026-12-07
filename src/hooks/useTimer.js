import { useEffect, useState } from 'react'

/**
 * One running timer for the whole app: the top bar and the module page show the
 * same state.
 */
export function useTimer(initial) {
  const [timer, setTimer] = useState({
    ...initial,
    seconds: initial.startSeconds,
    isRunning: true,
  })

  useEffect(() => {
    if (!timer.isRunning) return undefined
    const id = setInterval(
      () => setTimer((t) => ({ ...t, seconds: t.seconds + 1 })),
      1000,
    )
    return () => clearInterval(id)
  }, [timer.isRunning])

  // Start button of a task: pause / resume if it is the current session.
  const isCurrent = (t, task) =>
    t.task === task && (t.isRunning || t.seconds > 0)

  const api = {
    start: (task, module) =>
      setTimer((t) => ({
        ...t,
        task,
        module,
        seconds: 0,
        isRunning: true,
        session: t.session + 1,
        startedAt: new Date().toLocaleTimeString('nl-BE', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      })),
    toggle: () => setTimer((t) => ({ ...t, isRunning: !t.isRunning })),
    // `saved` keeps the last stored session, for the overview after stopping.
    stop: () =>
      setTimer((t) => ({
        ...t,
        saved: { task: t.task, seconds: t.seconds },
        seconds: 0,
        isRunning: false,
      })),
  }

  return {
    ...timer,
    ...api,
    isActive: (task) => timer.isRunning && timer.task === task,
    play: (task, module) =>
      isCurrent(timer, task) ? api.toggle() : api.start(task, module),
  }
}
