// Single source of truth for the 9-week wedding plan.
export const START = new Date(2026, 10, 30) // Mon Nov 30 2026 — Day 1
export const END = new Date(2027, 0, 31)    // Sun Jan 31 2027 — Day 63
export const TOTAL_DAYS = 63
export const START_WEIGHT = 82
export const GOAL_WEIGHT = 77

// Weekly template (getDay(): 0 = Sun … 6 = Sat)
export const WEEK = {
  1: ['push', 'Upper A'],
  2: ['legs', 'Lower A'],
  3: ['hiit', 'HIIT'],
  4: ['pull', 'Upper B'],
  5: ['legs', 'Lower B'],
  6: ['active', 'Long Walk'],
  0: ['rest', 'Rest'],
}

export function phaseOf(d) {
  if (d < new Date(2026, 11, 7)) return 'reentry'
  if (d < new Date(2026, 11, 28)) return 'build'
  if (d < new Date(2027, 0, 25)) return 'shred'
  return 'peak'
}

export const PHASE_NAMES = { reentry: 'Re-entry', build: 'Build', shred: 'Shred', peak: 'Wedding Week' }

const DETAIL = {
  reentry: { 1: '2 sets · 70%', 2: '2 sets · 70%', 3: 'Incline Walk 30m', 4: '2 sets · 70%', 5: '2 sets · 70%', 6: '45 min · easy' },
  build:   { 1: '3 sets + Core', 2: '3 sets', 3: 'HIIT 15m + Core', 4: '3 sets', 5: '3 sets + Core', 6: '60 min walk' },
  shred:   { 1: '4 sets + Core', 2: '4 sets + finisher', 3: 'HIIT 25m + Core', 4: '4 sets + finisher', 5: '4 sets + Core', 6: 'Walk-jog 5K' },
}

// Wedding week: drop volume, keep the pump, stay fresh
const PEAK = {
  25: ['upper', 'Full Body', '3 sets · pump'],
  26: ['active', 'Walk 45m', '+ Core'],
  27: ['upper', 'Upper Pump', 'last hard-ish'],
  28: ['active', 'Walk 30m', 'light'],
  29: ['taper', 'Pushups', '3 × 15 · AM'],
  30: ['race', '💍 Wedding', 'enjoy it!'],
  31: ['race', '💍 Wedding', 'enjoy it!'],
}

const SPECIAL = {
  '2026-11-30': ['push', 'DAY 1 · Upper A', '2 sets · 70%'],
  '2026-12-20': ['race', '👔 Fit Check 1', 'try black suit'],
  '2027-1-10':  ['race', '👔 Fit Check 2', 'photo + waist'],
  '2027-1-24':  ['race', '👔 Fit Check 3', 'final fitting'],
}

/** [type, focus, detail] for any date inside the plan. */
export function dayCell(d) {
  const special = SPECIAL[`${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`]
  if (special) return special
  const phase = phaseOf(d)
  if (phase === 'peak') return PEAK[d.getDate()]
  const dow = d.getDay()
  const [type, focus] = WEEK[dow]
  return [type, focus, dow === 0 ? '' : DETAIL[phase][dow]]
}

export const isTrainingDay = (type) => !['rest', 'race'].includes(type)

export function dayNumber(d) {
  const a = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  return Math.round((a - START) / 86400000) + 1
}

export const dateKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

// Daily reminders (local time). `days` = getDay() values, omitted = every day.
export const REMINDERS = [
  { id: 'weigh',   time: '06:15', title: '⚖️ Monday weigh-in', body: 'Before food or water: weight + waist at navel. Log it.', days: [1] },
  { id: 'pre',     time: '06:30', title: '🍌 Pre-workout', body: '1 banana + black coffee. Gym in 15 min.' },
  { id: 'gym',     time: '06:45', title: '🏋️ Gym time', body: "Today's session is in the tracker. Show up.", days: [1, 2, 3, 4, 5, 6] },
  { id: 'bfast',   time: '08:30', title: '🍳 Breakfast', body: 'Egg bhurji (2 whole + 4 whites) + 2 toast.' },
  { id: 'water1',  time: '10:00', title: '💧 Water', body: '500 ml now. Target 3.8 L today.' },
  { id: 'whey',    time: '11:00', title: '💪 Protein hit', body: '1 scoop whey + 1 fruit.' },
  { id: 'lunch',   time: '13:30', title: '🍛 Lunch', body: 'Salad first · 2 roti · dal · sabzi · dahi. Then 10-min walk.' },
  { id: 'water2',  time: '15:00', title: '💧 Water + stand up', body: '500 ml + walk 2 minutes.' },
  { id: 'snack',   time: '17:00', title: '🥣 Snack', body: 'Hung curd + roasted chana. Chai without sugar.' },
  { id: 'steps',   time: '18:30', title: '👟 Step check', body: 'Under 7,000 steps? Walk 20 min now.' },
  { id: 'dinner',  time: '19:45', title: '🥘 Dinner by 8', body: 'Paneer + soya + veg. No roti, no rice.' },
  { id: 'log',     time: '21:30', title: '✅ Log your day', body: 'Tick today in the FIT RANA tracker.' },
  { id: 'sleep',   time: '22:30', title: '😴 Lights out', body: 'Phone down. 7–8 hrs sleep burns belly fat.' },
]

// Daily habit checklist
export const HABITS = [
  { id: 'workout', label: "Today's workout done", icon: '🏋️', training: true },
  { id: 'core',    label: 'Core / stomach vacuums (5 × 20s)', icon: '🧘' },
  { id: 'meals',   label: 'All meals on plan (no extras)', icon: '🍽️' },
  { id: 'protein', label: 'Protein ~148g (whey taken)', icon: '💪' },
  { id: 'dinner',  label: 'Dinner before 8 PM · no roti/rice', icon: '🌙' },
  { id: 'sugar',   label: 'Zero sugar / mithai / cold drinks', icon: '🚫' },
  { id: 'sleep',   label: '7+ hours sleep last night', icon: '😴' },
]
export const WATER_GOAL = 8   // glasses of ~475 ml ≈ 3.8 L
export const STEP_GOAL = (d) => (phaseOf(d) === 'reentry' ? 8000 : phaseOf(d) === 'shred' ? 12000 : 10000)
