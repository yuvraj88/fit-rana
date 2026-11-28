const DAYS = [
  {
    day: 'MON', name: 'Upper A — Chest & Shoulders', color: '#ff6b35', icon: '💪',
    why: 'Broader chest & shoulders make the bandhgala sit sharp and the waist look smaller.',
    ex: [
      ['Incline Dumbbell Press', 'Bench at 30°. Lower for 3 sec, press hard.', '3 × 8–10'],
      ['Flat Machine / Barbell Press', 'Shoulder blades pinched back the whole set.', '3 × 8–10'],
      ['Seated Dumbbell Shoulder Press', 'Don\'t arch the lower back.', '3 × 10'],
      ['Lateral Raises', 'Light weight, slow. This builds the "V" that fills a jacket.', '3 × 12–15'],
      ['Cable Triceps Pushdown', 'Elbows pinned to your sides.', '3 × 12'],
      ['Core Routine', 'Full 15-min core block (see below).', '15 min'],
    ],
  },
  {
    day: 'TUE', name: 'Lower A — Squat Day', color: '#a78bfa', icon: '🦵',
    why: 'Legs are your biggest muscles — they burn the most calories per session.',
    ex: [
      ['Goblet or Back Squat', 'Sit between your heels, chest tall.', '3 × 8'],
      ['Romanian Deadlift', 'Push hips back, feel the hamstrings stretch.', '3 × 10'],
      ['Walking Lunges', 'Long steps, knee kisses the floor.', '3 × 10 / leg'],
      ['Lying Leg Curl', 'Squeeze 1 sec at the top.', '3 × 12'],
      ['Standing Calf Raise', 'Full stretch at the bottom.', '3 × 15'],
      ['Incline Treadmill Walk', '10–12% incline, 5 km/h. No holding the rails.', '15 min'],
    ],
  },
  {
    day: 'WED', name: 'HIIT + Core', color: '#e8ff47', icon: '⚡',
    why: 'Short, hard intervals burn calories without eating into muscle recovery.',
    ex: [
      ['Warm-up', 'Easy bike or brisk walk.', '5 min'],
      ['Bike / Rower Intervals', '30 sec all-out · 60 sec easy. Week 1: just walk on incline.', '8–12 rounds'],
      ['Circuit (Shred phase)', 'KB swings 15 · Mountain climbers 30s · Burpees 8 — no rest between.', '3 rounds'],
      ['Core Routine', 'Full 15-min core block.', '15 min'],
    ],
  },
  {
    day: 'THU', name: 'Upper B — Back & Posture', color: '#47c9ff', icon: '🧍',
    why: 'Strong upper back = shoulders back, chest up, belly in — instantly better in every photo.',
    ex: [
      ['Lat Pulldown', 'Pull to the upper chest, elbows down to pockets.', '3 × 10'],
      ['Seated Cable Row', 'Chest tall, squeeze shoulder blades 1 sec.', '3 × 10'],
      ['Chest-Supported DB Row', 'No swinging — the bench does the cheating for you.', '3 × 10'],
      ['Face Pulls', 'Rope to forehead, thumbs back. Posture fixer.', '3 × 15'],
      ['Dumbbell Curl', 'Slow down, no swinging.', '3 × 12'],
      ['Finisher (Shred phase)', 'Push-ups + band rows: 10/10, 9/9 … down to 1/1.', '5 min'],
    ],
  },
  {
    day: 'FRI', name: 'Lower B — Hinge + Full Body', color: '#a78bfa', icon: '🏋️',
    why: 'Deadlifts and carries train the whole midsection to brace — a flatter-looking stomach under a shirt.',
    ex: [
      ['Trap-Bar / Conventional Deadlift', 'Brace like someone will punch your stomach. Flat back.', '3 × 6'],
      ['Leg Press', 'Feet shoulder-width, don\'t lock the knees.', '3 × 12'],
      ['Bulgarian Split Squat', 'Back foot on a bench. Brutal and effective.', '3 × 8 / leg'],
      ['Farmer\'s Carry', 'Heavy dumbbells, walk tall, belly braced.', '3 × 40 m'],
      ['Hanging Knee Raises', 'No swinging, curl the pelvis up.', '3 × 12'],
      ['Core Routine', 'Full 15-min core block.', '15 min'],
    ],
  },
  {
    day: 'SAT', name: 'Long Walk / Walk-Jog', color: '#f9a84d', icon: '🚶',
    why: 'Low-intensity steps burn fat with zero recovery cost. This is the quiet belly-fat killer.',
    ex: [
      ['Re-entry & Build', 'Brisk walk outdoors, podcast on.', '45–60 min'],
      ['Shred phase', 'Walk 4 min / jog 1 min, cover 5 km.', '~45 min'],
    ],
  },
]

const ROWS_BG = ['#1a1a2e', '#0f3460', '#1a2e1a', '#2e1a1a', '#1a2e2e', '#2e2a1a']

export default function WorkoutSplit() {
  return (
    <>
      <div className="section-title"><span className="icon">🏋️</span> The Weekly Split — 5 Gym Days + 1 Walk <div className="line"></div></div>
      <div style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '16px', lineHeight: 1.7 }}>
        60 minutes per session. Rest 90 sec between heavy sets, 60 sec on isolation moves.
        <strong style={{ color: 'var(--text)' }}> Re-entry:</strong> 2 sets at 70% ·
        <strong style={{ color: 'var(--text)' }}> Build:</strong> 3 sets, add weight weekly ·
        <strong style={{ color: 'var(--text)' }}> Shred:</strong> 4 sets on the first 3 moves + finishers.
        Sunday is full rest.
      </div>
      {DAYS.map(d => (
        <div className="card" key={d.day} style={{ borderLeft: `3px solid ${d.color}` }}>
          <div className="card-title" style={{ color: d.color }}>{d.icon} {d.day} · {d.name}</div>
          <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '10px' }}>{d.why}</div>
          {d.ex.map(([name, tip, sets], i) => (
            <div className="exercise-row" key={name}>
              <div className="exercise-num">{String(i + 1).padStart(2, '0')}</div>
              <div className="exercise-img" style={{ background: ROWS_BG[i % ROWS_BG.length], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0 }}>{d.icon}</div>
              <div className="exercise-info">
                <div className="exercise-name">{name}</div>
                <div className="exercise-tip">{tip}</div>
              </div>
              <div className="exercise-sets">{sets}</div>
            </div>
          ))}
        </div>
      ))}
    </>
  )
}
