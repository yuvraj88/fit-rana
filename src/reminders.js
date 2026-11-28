import { REMINDERS, START, END, dayCell, dayNumber, isTrainingDay } from './plan'

// ── localStorage helpers (never throw) ──
export function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback }
}
export function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage blocked */ }
}

export const notifySupported = () => typeof window !== 'undefined' && 'Notification' in window

export async function enableNotifications() {
  if (!notifySupported()) return 'unsupported'
  const result = await Notification.requestPermission()
  if (result === 'granted') await show('✅ FIT RANA reminders on', 'You will be reminded about meals, water, gym and sleep.')
  return result
}

async function show(title, body) {
  const opts = { body, icon: 'icon-192.png', badge: 'icon-192.png', tag: title }
  try {
    const reg = await navigator.serviceWorker?.getRegistration()
    if (reg) return await reg.showNotification(title, opts)
  } catch { /* fall through */ }
  try { new Notification(title, opts) } catch { /* ignore */ }
}

const hhmm = (d) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`

/**
 * Fires reminders while the app is open (or installed and running in the background).
 * For reminders when the app is fully closed, use the calendar export.
 */
export function startScheduler() {
  const tick = () => {
    if (!notifySupported() || Notification.permission !== 'granted') return
    const enabled = load('fr-reminders', {})
    const fired = load('fr-fired', {})
    const now = new Date()
    const today = now.toDateString()
    for (const r of REMINDERS) {
      if (enabled[r.id] === false) continue
      if (r.days && !r.days.includes(now.getDay())) continue
      // fire within a 10-minute window after the set time, once per day
      const [h, m] = r.time.split(':').map(Number)
      const due = new Date(now); due.setHours(h, m, 0, 0)
      const late = (now - due) / 60000
      if (late < 0 || late > 10 || fired[r.id] === today) continue
      let body = r.body
      if (r.id === 'gym') {
        const [type, focus, detail] = dayCell(now)
        if (!isTrainingDay(type)) continue
        body = `Day ${dayNumber(now)} · ${focus}${detail ? ' — ' + detail : ''}`
      }
      fired[r.id] = today
      show(r.title, body)
    }
    save('fr-fired', fired)
  }
  tick()
  const id = setInterval(tick, 30000)
  document.addEventListener('visibilitychange', tick)
  return () => { clearInterval(id); document.removeEventListener('visibilitychange', tick) }
}

// ── Calendar (.ics) export — works even when the app is closed ──
const ymd = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/[,;]/g, (c) => '\\' + c).replace(/\n/g, '\\n')
const BYDAY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA']

function event({ uid, start, time, mins = 15, title, body, rrule }) {
  const [h, m] = time.split(':')
  const end = new Date(2000, 0, 1, +h, +m + mins)
  const lines = [
    'BEGIN:VEVENT',
    `UID:${uid}@fit-rana`,
    `DTSTAMP:${ymd(new Date())}T000000Z`,
    `DTSTART:${ymd(start)}T${h}${m}00`,
    `DTEND:${ymd(start)}T${hhmm(end).replace(':', '')}00`,
    `SUMMARY:${esc(title)}`,
    `DESCRIPTION:${esc(body)}`,
  ]
  if (rrule) lines.push(`RRULE:${rrule}`)
  lines.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(title)}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT')
  return lines.join('\r\n')
}

export function buildICS() {
  const enabled = load('fr-reminders', {})
  const today = new Date(); today.setHours(0, 0, 0, 0)
  const from = today > START ? today : START
  const until = `UNTIL=${ymd(END)}T235959`
  const events = []

  for (const r of REMINDERS) {
    if (enabled[r.id] === false || r.id === 'gym') continue
    // first matching day on/after `from`
    const first = new Date(from)
    while (r.days && !r.days.includes(first.getDay())) first.setDate(first.getDate() + 1)
    const rrule = r.days
      ? `FREQ=WEEKLY;BYDAY=${r.days.map((d) => BYDAY[d]).join(',')};${until}`
      : `FREQ=DAILY;${until}`
    events.push(event({ uid: r.id, start: first, time: r.time, title: r.title, body: r.body, rrule }))
  }

  // One event per workout day, named with that day's session
  if (enabled.gym !== false) {
    for (let d = new Date(from); d <= END; d.setDate(d.getDate() + 1)) {
      const [type, focus, detail] = dayCell(d)
      const n = dayNumber(d)
      if (type === 'race') {
        events.push(event({ uid: `special-${ymd(d)}`, start: d, time: '10:00', mins: 30, title: focus, body: detail }))
      } else if (isTrainingDay(type)) {
        events.push(event({ uid: `gym-${ymd(d)}`, start: d, time: '06:45', mins: 60, title: `🏋️ Day ${n} · ${focus}`, body: detail || '' }))
      }
    }
  }

  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//FIT RANA//Wedding Plan//EN', 'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:FIT RANA', ...events, 'END:VCALENDAR'].join('\r\n')
}

export function downloadICS() {
  const blob = new Blob([buildICS()], { type: 'text/calendar;charset=utf-8' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'fit-rana-reminders.ics'
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 5000)
}
