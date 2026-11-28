const ROWS = [["START", "Nov 30", "82.0", "Baseline — first gym day"], ["W1", "Dec 7", "", ""], ["W2", "Dec 14", "", ""], ["W3", "Dec 21", "", "Fit Check 1 (Dec 20)"], ["W4", "Dec 28", "", "End of Build"], ["W5", "Jan 4", "", ""], ["W6", "Jan 11", "", "Fit Check 2 (Jan 10)"], ["W7", "Jan 18", "", ""], ["W8", "Jan 25", "", "Fit Check 3 (Jan 24)"], ["GOAL", "Wedding", "77.0", "💍 Suit fits!"]]

const th = (color = 'var(--muted)', align = 'left') => ({ textAlign: align, padding: '10px 12px', fontFamily: "'DM Mono',monospace", fontSize: '10px', color, textTransform: 'uppercase', letterSpacing: '0.1em' })
const td = { padding: '10px 12px', textAlign: 'center' }

export default function ProgressTracker() {
  return (
    <>
      <div className="section-title"><span className="icon">📏</span> Weekly Progress Tracker <div className="line"></div></div>
      <div style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '20px' }}>Weigh every Monday morning — after the toilet, before water, same time. Measure waist at navel level, relaxed (don't suck in). Track honestly.</div>

      <div className="card" style={{ overflowX: 'auto' }}>
        <table id="progressTable" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', minWidth: '600px' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border)' }}>
              <th style={th()}>Week</th>
              <th style={th()}>Date</th>
              <th style={th('var(--accent)', 'center')}>Weight (kg)</th>
              <th style={th('var(--accent2)', 'center')}>Waist (cm)</th>
              <th style={th('var(--accent3)', 'center')}>Change</th>
              <th style={th()}>Notes</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([wk, date, kg, note]) => {
              const start = wk === 'START', goal = wk === 'GOAL'
              const color = goal ? 'var(--green)' : start ? 'var(--accent)' : 'var(--muted)'
              return (
                <tr key={wk} style={{ borderBottom: goal ? '2px solid var(--green)' : '1px solid var(--border)', background: goal ? 'rgba(74,222,128,0.08)' : start ? 'rgba(232,255,71,0.06)' : undefined }}>
                  <td style={{ padding: '10px 12px', fontFamily: "'Bebas Neue',sans-serif", fontSize: '17px', color }}>{wk}</td>
                  <td style={{ padding: '10px 12px', color: 'var(--muted)', fontSize: '12px' }}>{date}</td>
                  <td style={{ ...td, color: goal ? 'var(--green)' : undefined }}>{kg ? <strong>{kg}</strong> : '___'}</td>
                  <td style={td}>___</td>
                  <td style={{ ...td, color: goal ? 'var(--green)' : 'var(--muted)' }}>{start ? '—' : goal ? '−5 kg' : '___'}</td>
                  <td style={{ padding: '10px 12px', color: goal ? 'var(--green)' : 'var(--muted)', fontSize: '12px' }}>{note}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '8px', padding: '0 4px' }}>💡 Healthy pace is 0.5–0.7 kg/week. Losing faster than 1 kg/week after Week 2? Add a roti at lunch — you're losing muscle, which makes the belly look softer, not flatter.</div>
    </>
  )
}
