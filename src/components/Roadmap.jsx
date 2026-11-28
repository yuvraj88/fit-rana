const PHASES = [
  { cls: 'phase-1', n: '01', when: 'NOV 30 – DEC 6 · Re-entry', focus: 'Back in the gym after a month off. 70% weights, 2 sets, 8K steps. Clean up food — no new diet drama, just the meal plan.', target: '−1 to −1.5 kg (water + bloat)' },
  { cls: 'phase-2', n: '02', when: 'DEC 7 – DEC 27 · Build', focus: 'Add weight every week. HIIT starts. 10K steps daily. Survive wedding-season dinners with the plate rule.', target: '−1.5 kg · Fit Check Dec 20' },
  { cls: 'phase-3', n: '03', when: 'DEC 28 – JAN 24 · Shred', focus: '4 sets + finishers. 12K steps. Zero sugar, zero fried. This is where the belly visibly shrinks.', target: '−2 kg · waist −4 cm' },
  { n: '04', when: 'JAN 25 – 31 · Wedding Week', focus: 'Lower volume, stay fresh. Low salt, no new foods, 8 hrs sleep. Last pump session 3 days before the main function.', target: '💍 Suit fits. Shirt hangs flat.', gold: true },
]

export default function Roadmap() {
  return (
    <>
      <div className="section-title"><span className="icon">🗺️</span> 9-Week Wedding Roadmap <div className="line"></div></div>
      <div className="phases" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))' }}>
        {PHASES.map(p => (
          <div key={p.n} className={`phase ${p.cls || ''}`} style={p.gold ? { borderTop: '3px solid #f59e0b' } : undefined}>
            <div className="phase-content">
              <div className="phase-num" style={p.gold ? { color: 'rgba(245,158,11,0.3)' } : undefined}>{p.n}</div>
              <div className="phase-month" style={p.gold ? { color: '#f59e0b' } : undefined}>{p.when}</div>
              <div className="phase-focus">{p.focus}</div>
              <div className="phase-target" style={p.gold ? { background: 'rgba(245,158,11,0.1)' } : undefined}>
                Target: <span style={p.gold ? { color: '#f59e0b' } : undefined}>{p.target}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
