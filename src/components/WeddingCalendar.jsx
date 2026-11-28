import CalDay, { LABELS, Legend } from './CalDay'
import { START, dayCell } from '../plan'

function Month({ year, month, title, banner, footer, leadIn }) {
  const first = new Date(year, month, 1)
  const days = new Date(year, month + 1, 0).getDate()
  const cells = []
  const offset = first.getDay()
  for (let i = 0; i < offset; i++) {
    // Show Nov 30 (Day 1) in the December grid
    if (leadIn && i === offset - 1) {
      const [t, f, c] = dayCell(START)
      cells.push(<CalDay key="lead" type={t} num="NOV 30" focus={f} core={c} />)
    } else cells.push(<CalDay key={'e' + i} type="empty" />)
  }
  for (let n = 1; n <= days; n++) {
    const d = new Date(year, month, n)
    const [t, f, c] = dayCell(d)
    cells.push(<CalDay key={n} type={t} num={n} focus={f} core={c} />)
  }
  return (
    <>
      <div className="section-title"><span className="icon">📅</span> {title} <div className="line"></div></div>
      {banner}
      <Legend />
      <div className="cal-grid">
        {LABELS.map(l => <div key={l} className="cal-day-label">{l}</div>)}
        {cells}
      </div>
      {footer}
    </>
  )
}

const box = (rgb) => ({ background: `rgba(${rgb},0.06)`, border: `1px solid rgba(${rgb},0.25)`, borderRadius: '10px', padding: '12px 16px', fontSize: '12px', marginBottom: '12px' })

export default function WeddingCalendar() {
  return (
    <>
      <Month
        year={2026} month={11} leadIn
        title="December 2026 — Re-entry + Build"
        banner={<>
          <div style={box('232,255,71')}>
            ⚡ <strong style={{ color: 'var(--accent)' }}>Week 1 (Nov 30 – Dec 6) is re-entry:</strong> 1 month off means your muscles are fine but tendons &amp; soreness aren't. Use ~70% of your old weights, 2 sets only. Leave 3 reps in the tank. Being sore enough to skip Wednesday is the #1 way comebacks die.
          </div>
          <div style={box('167,139,250')}>
            🏋️ <strong style={{ color: '#a78bfa' }}>Dec 7 – 27 is Build:</strong> 3 sets. Add 2.5 kg (or 1–2 reps) every week on main lifts. HIIT starts on Wednesdays. Daily steps: 10,000.
          </div>
        </>}
        footer={<div style={{ ...box('245,158,11'), marginTop: '12px' }}>
          👔 <strong style={{ color: '#f59e0b' }}>Dec 20 — Fit Check 1:</strong> Put on the black bandhgala. Button it fully, sit down in it, take a photo. Note which button pulls. That's your benchmark. · 🎄 Dec 25 &amp; 31: one indulgent meal each, not a whole day.
        </div>}
      />
      <Month
        year={2027} month={0}
        title="January 2027 — Shred + Wedding Week"
        banner={<>
          <div style={box('255,107,53')}>
            🔥 <strong style={{ color: 'var(--accent2)' }}>Dec 28 – Jan 24 is Shred:</strong> 4 sets on main lifts + a 5-minute finisher on Tue/Thu. HIIT goes to 25 min. Daily steps: 12,000. Calories stay at 1,950 — don't cut further, push the steps instead.
          </div>
          <div style={box('148,163,184')}>
            💍 <strong style={{ color: '#94a3b8' }}>Jan 25 – 31 is Wedding Week:</strong> volume drops, you stay fresh, not sore. No new foods, low salt, no late-night junk, 8 hrs sleep. <em>If the wedding date differs, slide this week so the last "Upper Pump" lands 3 days before the main function.</em>
          </div>
        </>}
        footer={<div style={{ ...box('0,212,170'), marginTop: '12px' }}>
          ✅ <strong style={{ color: '#00d4aa' }}>End goal:</strong> ~77 kg · waist down 5–7 cm · the black bandhgala buttons without pulling · the white shirt hangs straight at the stomach, not over it.
        </div>}
      />
    </>
  )
}
