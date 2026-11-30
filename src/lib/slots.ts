// Available-slots helper for the weekly schedule.
// PLACEHOLDER VALUES: edit these three constants (working hours, lesson length, buffer).
// Days use JS getDay(): 0=Sun ... 5=Fri, 6=Sat. A day that is missing from WORKING_HOURS is a day off.

export const WORKING_HOURS: Record<number, { from: string; to: string }> = {
  6: { from: '14:00', to: '21:00' }, // Sat
  0: { from: '14:00', to: '21:00' }, // Sun
  1: { from: '14:00', to: '21:00' }, // Mon
  2: { from: '14:00', to: '21:00' }, // Tue
  3: { from: '14:00', to: '21:00' }, // Wed
  4: { from: '14:00', to: '21:00' }, // Thu
  // 5 (Fri) is off
}
export const LESSON_MINUTES = 60
export const BUFFER_MINUTES = 30 // minimum gap before and after each existing lesson (online lessons, travel or rest)

export interface FreeSlot { start: string; end: string }

const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + (m || 0)
}
const toStr = (n: number) =>
  `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`

// busyTimes: start times ("HH:mm") of lessons already on that day.
// Returns free windows inside the working hours that fit at least one lesson.
export function freeSlotsForDay(jsDay: number, busyTimes: string[]): FreeSlot[] {
  const wh = WORKING_HOURS[jsDay]
  if (!wh) return []
  const dayStart = toMin(wh.from)
  const dayEnd = toMin(wh.to)
  const blocks = busyTimes
    .map(t => ({ s: toMin(t) - BUFFER_MINUTES, e: toMin(t) + LESSON_MINUTES + BUFFER_MINUTES }))
    .sort((a, b) => a.s - b.s)
  const out: FreeSlot[] = []
  let cursor = dayStart
  for (const b of blocks) {
    if (b.s - cursor >= LESSON_MINUTES) out.push({ start: toStr(cursor), end: toStr(Math.min(b.s, dayEnd)) })
    cursor = Math.max(cursor, b.e)
  }
  if (dayEnd - cursor >= LESSON_MINUTES) out.push({ start: toStr(cursor), end: toStr(dayEnd) })
  return out
}

export function formatSlotTime(t: string): string {
  const [h, m] = t.split(':').map(Number)
  const suffix = h >= 12 ? 'م' : 'ص'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:${String(m).padStart(2, '0')} ${suffix}`
}
