export const FIRST_HOUR = 8
export const LAST_HOUR = 18

/** "10:45" → number of quarter-hour rows counted from FIRST_HOUR */
export const toSlot = (time) => {
  const [h, m] = time.split(':').map(Number)
  return (h - FIRST_HOUR) * 4 + Math.round(m / 15)
}
