import { useEffect, useMemo, useState } from 'react'
import {
  START, END, TOTAL_DAYS, START_WEIGHT, GOAL_WEIGHT, HABITS, REMINDERS, WATER_GOAL, STEP_GOAL,
  PHASE_NAMES, phaseOf, dayCell, dayNumber, dateKey, isTrainingDay,
} from '../plan'
import { load, save, notifySupported, enableNotifications, downloadICS } from '../reminders'

const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
const clampToPlan = (d) => new Date(d < START ? START : d > END ? END : d)

function scoreFor(date, entry = {}) {
  const [type] = dayCell(date)
  const items = HABITS.filter((h) => !h.training || isTrainingDay(type))
  const done = items.filter((h) => entry.habits?.[h.id]).length
    + ((entry.water || 0) >= WATER_GOAL ? 1 : 0)
    + ((entry.steps || 0) >= STEP_GOAL(date) ? 1 : 0)
  return Math.round((done / (items.length + 2)) * 100)
}

const pill = (bg, color) => ({ display: 'inline-block', padding: '4px 10px', borderRadius: '999px', background: bg, color, fontSize: '11px', fontWeight: 600 })
const btn = { background: 'var(--accent)', color: '#111', border: 'none', borderRadius: '8px', padding: '10px 14px', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }
const ghost = { ...btn, background: 'transparent', color: 'var(--text)', border: '1px solid var(--border)' }

export default function DailyTracker() {
  const realToday = startOfDay(new Date())
  const [date, setDate] = useState(clampToPlan(realToday))
  const [log, setLog] = useState(() => load('fr-log', {}))
  const [weights, setWeights] = useState(() => load('fr-weights', {}))
  const [enabled, setEnabled] = useState(() => load('fr-reminders', {}))
  const [perm, setPerm] = useState(notifySupported() ? Notification.permission : 'unsupported')
  const [kg, setKg] = useState('')
  const [waist, setWaist] = useState('')

  useEffect(() => save('fr-log', log), [log])
  useEffect(() => save('fr-weights', weights), [weights])
  useEffect(() => save('fr-reminders', enabled), [enabled])

  const key = dateKey(date)
  const entry = log[key] || {}
  const [type, focus, detail] = dayCell(date)
  const n = dayNumber(date)
  const score = scoreFor(date, entry)
  const stepGoal = STEP_GOAL(date)
  const daysToStart = Math.round((START - realToday) / 86400000)

  const update = (patch) => setLog((l) => ({ ...l, [key]: { ...entry, ...patch } }))
  const toggleHabit = (id) => update({ habits: { ...entry.habits, [id]: !entry.habits?.[id] } })
  const shift = (days) => {
    const d = new Date(date); d.setDate(d.getDate() + days)
    if (d >= START && d <= END) setDate(d)
  }

  // Streak: consecutive days ≥ 80% ending today (today may still be in progress)
  const streak = useMemo(() => {
    let s = 0
    const d = clampToPlan(realToday)
    if (scoreFor(d, log[dateKey(d)]) < 80) d.setDate(d.getDate() - 1)
    while (d >= START && scoreFor(d, log[dateKey(d)]) >= 80) { s++; d.setDate(d.getDate() - 1) }
    return s
  }, [log])

  const last14 = useMemo(() => {
    const out = []
    const end = clampToPlan(realToday)
    for (let i = 13; i >= 0; i--) {
      const d = new Date(end); d.setDate(d.getDate() - i)
      if (d >= START) out.push([d, scoreFor(d, log[dateKey(d)])])
    }
    return out
  }, [log])

  const weightRows = Object.entries(weights).sort(([a], [b]) => (a < b ? 1 : -1))
  const latest = weightRows[0]?.[1]?.kg
  const saveWeight = () => {
    if (!kg && !waist) return
    setWeights((w) => ({ ...w, [dateKey(realToday)]: { kg: kg ? +kg : undefined, waist: waist ? +waist : undefined } }))
    setKg(''); setWaist('')
  }

  const turnOn = async () => setPerm(await enableNotifications())

  const scoreColor = score >= 80 ? 'var(--green)' : score >= 50 ? 'var(--accent)' : 'var(--accent2)'

  return (
    <>
      <div className="section-title"><span className="icon">✅</span> Today — Daily Tracker <div className="line"></div></div>

      {daysToStart > 0 && (
        <div style={{ background: 'rgba(232,255,71,0.08)', border: '1px solid rgba(232,255,71,0.3)', borderRadius: '10px', padding: '12px 16px', fontSize: '13px', marginBottom: '12px' }}>
          ⏳ <strong style={{ color: 'var(--accent)' }}>Plan starts in {daysToStart} day{daysToStart > 1 ? 's' : ''}</strong> (Mon Nov 30). Turn on reminders below now so Monday morning is automatic.
        </div>
      )}

      <div className="tracker-grid">
        {/* ── Day card ── */}
        <div className="card" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <button style={ghost} onClick={() => shift(-1)} aria-label="Previous day">◀</button>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '28px', lineHeight: 1 }}>DAY {n} <span style={{ color: 'var(--muted)', fontSize: '18px' }}>/ {TOTAL_DAYS}</span></div>
              <div style={{ fontSize: '12px', color: 'var(--muted)' }}>
                {date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}
                {key === dateKey(realToday) && ' · Today'}
              </div>
            </div>
            <button style={ghost} onClick={() => shift(1)} aria-label="Next day">▶</button>
          </div>

          <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', flexWrap: 'wrap', margin: '12px 0' }}>
            <span style={pill('rgba(71,201,255,0.15)', 'var(--accent3)')}>{PHASE_NAMES[phaseOf(date)]}</span>
            <span style={pill('rgba(255,107,53,0.15)', 'var(--accent2)')}>{focus}{detail ? ` · ${detail}` : ''}</span>
          </div>

          {HABITS.filter((h) => !h.training || isTrainingDay(type)).map((h) => (
            <label key={h.id} className={`habit ${entry.habits?.[h.id] ? 'done' : ''}`}>
              <input type="checkbox" checked={!!entry.habits?.[h.id]} onChange={() => toggleHabit(h.id)} />
              <span className="habit-icon">{h.icon}</span>
              <span>{h.id === 'workout' ? `${focus} done` : h.label}</span>
            </label>
          ))}

          <div style={{ marginTop: '14px', fontSize: '12px', color: 'var(--muted)' }}>💧 Water — {entry.water || 0} / {WATER_GOAL} glasses (~3.8 L)</div>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '6px' }}>
            {Array.from({ length: WATER_GOAL }, (_, i) => (
              <button key={i} className={`glass ${i < (entry.water || 0) ? 'full' : ''}`}
                onClick={() => update({ water: i < (entry.water || 0) ? i : i + 1 })} aria-label={`Glass ${i + 1}`}>💧</button>
            ))}
          </div>

          <div style={{ marginTop: '14px', fontSize: '12px', color: 'var(--muted)' }}>👟 Steps — goal {stepGoal.toLocaleString('en-IN')}</div>
          <input className="tracker-input" type="number" inputMode="numeric" placeholder="e.g. 10500"
            value={entry.steps ?? ''} onChange={(e) => update({ steps: e.target.value === '' ? undefined : +e.target.value })} />
        </div>

        {/* ── Score + weight ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="card" style={{ marginBottom: 0 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Day score</div>
                <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '44px', color: scoreColor, lineHeight: 1 }}>{score}%</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '11px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Streak (≥80%)</div>
                <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '44px', lineHeight: 1 }}>🔥 {streak}</div>
              </div>
            </div>
            <div style={{ height: '8px', background: 'var(--border)', borderRadius: '4px', marginTop: '10px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${score}%`, background: scoreColor, transition: 'width .3s' }}></div>
            </div>
            {last14.length > 0 && <>
              <div style={{ fontSize: '11px', color: 'var(--muted)', margin: '14px 0 6px' }}>Last {last14.length} days</div>
              <div style={{ display: 'flex', gap: '4px', alignItems: 'flex-end', height: '48px' }}>
                {last14.map(([d, s]) => (
                  <div key={dateKey(d)} title={`${d.toDateString()}: ${s}%`} onClick={() => setDate(d)}
                    style={{ flex: 1, cursor: 'pointer', height: `${Math.max(s, 4)}%`, borderRadius: '3px', background: s >= 80 ? 'var(--green)' : s >= 50 ? 'var(--accent)' : 'var(--border)', outline: dateKey(d) === key ? '2px solid var(--text)' : 'none' }}></div>
                ))}
              </div>
            </>}
          </div>

          <div className="card" style={{ marginBottom: 0 }}>
            <div className="card-title">⚖️ Weigh-in (Mondays, fasted)</div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <input className="tracker-input" style={{ flex: 1, minWidth: '90px' }} type="number" step="0.1" inputMode="decimal" placeholder="Weight kg" value={kg} onChange={(e) => setKg(e.target.value)} />
              <input className="tracker-input" style={{ flex: 1, minWidth: '90px' }} type="number" step="0.5" inputMode="decimal" placeholder="Waist cm" value={waist} onChange={(e) => setWaist(e.target.value)} />
              <button style={btn} onClick={saveWeight}>Save</button>
            </div>
            <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '10px' }}>
              Start {START_WEIGHT} kg → goal {GOAL_WEIGHT} kg
              {latest && <> · now <strong style={{ color: 'var(--text)' }}>{latest} kg</strong> ({(latest - START_WEIGHT).toFixed(1)} kg) · {Math.max(0, latest - GOAL_WEIGHT).toFixed(1)} kg to go</>}
            </div>
            {weightRows.slice(0, 5).map(([d, w]) => (
              <div key={d} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', padding: '6px 0', borderTop: '1px solid var(--border)', marginTop: '6px' }}>
                <span style={{ color: 'var(--muted)' }}>{d}</span>
                <span>{w.kg ? `${w.kg} kg` : '—'} · {w.waist ? `${w.waist} cm` : '—'}</span>
                <button onClick={() => setWeights((all) => { const c = { ...all }; delete c[d]; return c })}
                  style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer' }} aria-label="Delete entry">✕</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Reminders ── */}
      <div className="section-title" id="reminders"><span className="icon">🔔</span> Reminders &amp; Notifications <div className="line"></div></div>
      <div className="tracker-grid">
        <div className="card" style={{ marginBottom: 0 }}>
          <div className="card-title">📅 Option 1 — Phone calendar (recommended)</div>
          <div style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '12px' }}>
            Adds every reminder below, plus each day's named workout ("Day 12 · Upper A — 3 sets + Core") and the fit checks, to your calendar until Jan 31.
            <strong style={{ color: 'var(--text)' }}> Notifications arrive even when this app is closed.</strong>
          </div>
          <button style={btn} onClick={downloadICS}>⬇ Add reminders to calendar</button>
          <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '10px', lineHeight: 1.6 }}>
            Android: open the downloaded file → Calendar → Add. iPhone: open in Safari → Add All.
            Google Calendar may use its own default alert, so set the FIT RANA events to notify "at time of event".
          </div>
        </div>

        <div className="card" style={{ marginBottom: 0 }}>
          <div className="card-title">🔔 Option 2 — App notifications</div>
          <div style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '12px' }}>
            Pop-up reminders from this app. They fire while the app is open or running in the background. Install it on your home screen (browser menu → "Add to Home screen") for best results.
          </div>
          {perm === 'granted'
            ? <span style={pill('rgba(74,222,128,0.15)', 'var(--green)')}>✓ Notifications on</span>
            : perm === 'denied'
              ? <span style={pill('rgba(255,107,53,0.15)', 'var(--accent2)')}>Blocked. Allow notifications in browser site settings.</span>
              : perm === 'unsupported'
                ? <span style={pill('rgba(128,128,128,0.15)', 'var(--muted)')}>Not supported here. Use the calendar option.</span>
                : <button style={btn} onClick={turnOn}>🔔 Turn on notifications</button>}
        </div>
      </div>

      <div className="card" style={{ marginTop: '16px' }}>
        <div className="card-title">Your daily reminders (tap to switch off)</div>
        {REMINDERS.map((r) => {
          const on = enabled[r.id] !== false
          return (
            <label key={r.id} className={`habit ${on ? 'done' : ''}`} style={{ alignItems: 'flex-start' }}>
              <input type="checkbox" checked={on} onChange={() => setEnabled((e) => ({ ...e, [r.id]: !on }))} />
              <span style={{ fontFamily: "'DM Mono',monospace", color: 'var(--accent)', minWidth: '44px' }}>{r.time}</span>
              <span><strong>{r.title}</strong>{r.days && <span style={{ color: 'var(--muted)' }}> · {r.days.length === 1 ? 'Mondays' : 'Mon–Sat'}</span>}<br /><span style={{ color: 'var(--muted)', fontSize: '12px' }}>{r.body}</span></span>
            </label>
          )
        })}
        <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '8px' }}>Changed something? Download the calendar file again and the reminders update.</div>
      </div>
    </>
  )
}
