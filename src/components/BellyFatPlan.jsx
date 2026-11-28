const TRUTHS = [
  ['🎯', 'You Can\'t Spot-Reduce', 'Crunches don\'t burn belly fat. A calorie deficit does, and belly fat is usually the last to go. Core work makes the stomach look tighter and flatter once the fat comes off.'],
  ['👟', 'Steps Beat Extra Cardio', '10K steps (12K in the Shred phase) burns 400–500 kcal/day with zero recovery cost. Walk after lunch and dinner — 10 min each.'],
  ['🍚', 'No Carbs After 8 PM', 'Dinner = protein + veg only. Rotis and rice go at breakfast and lunch, when you can use them.'],
  ['🍬', 'Sugar Goes to Zero by Week 3', 'Chai sugar, mithai, biscuits, cold drinks. Liquid and hidden sugar is the biggest belly driver for desk jobs.'],
  ['🍺', 'Alcohol = Belly', 'Each drink is ~150–250 kcal and pauses fat burning for hours. Max 2 drinks per function, and none in the last 10 days.'],
  ['😴', 'Sleep 7–8 Hours', 'Poor sleep → high cortisol + hunger hormones → fat stays on the stomach. Lights out by 11.'],
  ['🧘', 'Stomach Vacuums Daily', 'Exhale fully, pull your navel to your spine, hold 20 sec × 5. It trains the deep core that keeps the stomach "tucked" in photos.'],
  ['🧂', 'Watch the Salt Late', 'In the last week, cut pickles, papad, namkeen. Less water retention = a flatter stomach on the day.'],
]

const SHAADI = [
  ['🍽️', 'The One-Plate Rule', 'One plate, never a second trip. Half salad/paneer tikka/dal, quarter roti, a spoon of rice. Skip the puri and the fried starters.'],
  ['🥤', 'Pre-Load at Home', 'Have a whey shake or 2 boiled eggs before you leave. Never arrive at a buffet hungry.'],
  ['🍮', 'One Sweet, Three Bites', 'Pick the best sweet on the counter. Three bites, then walk away.'],
  ['💃', 'Dance It Off', 'Baraat and sangeet dancing = 300+ kcal/hour. Be the guy on the dance floor, not by the buffet.'],
]

const FIT = [
  ['Dec 20', 'Fit Check 1', 'Black bandhgala on. Button it fully, sit in it, photo front + side. Measure waist at the navel.'],
  ['Jan 10', 'Fit Check 2', 'Same photos, same lighting. The middle buttons should pull less. If they don\'t → audit your food log.'],
  ['Jan 24', 'Fit Check 3', 'Final fitting. Get the white shirt pressed. If the bandhgala is still tight, a tailor can let out 1–2 cm — book it now, not on the wedding week.'],
]

function Rules({ items }) {
  return (
    <div className="rules-grid">
      {items.map(([icon, title, desc]) => (
        <div className="rule-card" key={title}>
          <div className="rule-icon">{icon}</div>
          <div>
            <div className="rule-title">{title}</div>
            <div className="rule-desc">{desc}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function BellyFatPlan() {
  return (
    <>
      <div className="section-title"><span className="icon">🎯</span> Belly Fat — What Actually Works <div className="line"></div></div>
      <Rules items={TRUTHS} />

      <div className="section-title"><span className="icon">🎉</span> Shaadi-Season Survival (December Functions) <div className="line"></div></div>
      <Rules items={SHAADI} />

      <div className="section-title"><span className="icon">👔</span> Suit Fit Checks <div className="line"></div></div>
      <div className="card">
        {FIT.map(([date, name, desc], i) => (
          <div className="exercise-row" key={date}>
            <div className="exercise-num">{String(i + 1).padStart(2, '0')}</div>
            <div className="exercise-info">
              <div className="exercise-name">{name} · <span style={{ color: '#f59e0b' }}>{date}</span></div>
              <div className="exercise-tip">{desc}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: '10px', padding: '14px 18px', fontSize: '13px', marginTop: '8px' }}>
        💡 <strong>The scale lies, the suit doesn't.</strong> Lifting again after a break can hold 1–2 kg of water in muscles for the first 2 weeks. Trust the waist tape and the fit checks more than the scale.
      </div>
    </>
  )
}
