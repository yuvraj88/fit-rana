const grads = {
  push:   'linear-gradient(135deg,rgba(255,107,53,0.35),rgba(192,57,43,0.35))',
  pull:   'linear-gradient(135deg,rgba(71,201,255,0.35),rgba(14,90,138,0.35))',
  legs:   'linear-gradient(135deg,rgba(167,139,250,0.35),rgba(91,33,182,0.35))',
  hiit:   'linear-gradient(135deg,rgba(232,255,71,0.35),rgba(156,163,0,0.35))',
  upper:  'linear-gradient(135deg,rgba(74,222,128,0.35),rgba(21,128,61,0.35))',
  active: 'linear-gradient(135deg,rgba(249,168,77,0.35),rgba(201,123,10,0.35))',
  run:    'linear-gradient(135deg,rgba(0,212,170,0.35),rgba(0,150,120,0.35))',
}

export const LABELS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

export const LEGEND = [
  ['#ff6b35', 'Upper A · Push'],
  ['#47c9ff', 'Upper B · Pull'],
  ['#a78bfa', 'Lower Body'],
  ['#e8ff47', 'HIIT / Conditioning'],
  ['#f9a84d', 'Long Walk / Jog'],
  ['#94a3b8', 'Deload / Light'],
  ['#f59e0b', 'Fit Check / Wedding'],
  ['#2a2a2a', 'Rest'],
]

export function Legend() {
  return (
    <div className="legend">
      {LEGEND.map(([c, l]) => (
        <div key={l} className="legend-item"><div className="legend-dot" style={{ background: c }}></div> {l}</div>
      ))}
    </div>
  )
}

// Weekly template (Mon → Sun). Phase changes the detail line.
export const WEEK = {
  1: ['push', 'Upper A'],
  2: ['legs', 'Lower A'],
  3: ['hiit', 'HIIT'],
  4: ['pull', 'Upper B'],
  5: ['legs', 'Lower B'],
  6: ['active', 'Long Walk'],
  0: ['rest', 'Rest'],
}

export default function CalDay({ type, num, focus, core }) {
  if (type === 'empty') return <div className="cal-day empty"></div>

  return (
    <div className={`cal-day ${type}`}>
      {grads[type] && (
        <div style={{ position: 'absolute', inset: 0, background: grads[type], borderRadius: '7px' }}></div>
      )}
      <div className="cal-day-inner">
        <div className="day-num">{num}</div>
        <div className="day-focus">{focus}</div>
        {core && <div className="day-core">{core}</div>}
      </div>
    </div>
  )
}
