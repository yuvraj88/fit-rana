const MEALS = [
  { tag: 'PRE-WORKOUT', emoji: '🍌', grad: '#f6a623,#e8623a', time: '6:30 AM · Pre-Workout', name: 'Fuel Up', kcal: 100, pro: '1g',
    items: ['1 banana', 'Black coffee — no sugar, no milk'] },
  { tag: 'BREAKFAST', emoji: '🍳', grad: '#f7971e,#ffd200', time: '8:30 AM · Post-Workout', name: 'Egg Bhurji Plate', kcal: 415, pro: '32g',
    items: ['2 whole eggs + 4 egg whites — bhurji with onion, tomato, capsicum', '2 slices multigrain toast OR 1 multigrain roti', '1 tsp oil / ghee max'] },
  { tag: 'MID-MORNING', emoji: '💪', grad: '#56ab2f,#a8e063', time: '11:00 AM · Mid-Morning', name: 'Protein Hit', kcal: 200, pro: '25g',
    items: ['1 scoop whey in water', '1 fruit — guava, apple or orange (winter fruits are perfect)'] },
  { tag: 'LUNCH', emoji: '🍛', grad: '#f46b45,#eea849', time: '1:30 PM · Lunch', name: 'Ghar Ka Khana 🔥', kcal: 580, pro: '29g',
    items: ['2 rotis — no ghee on top', '1 katori dal (thick, not watery)', '1 katori sabzi — methi, palak, gobhi, matar (winter greens)', '150g dahi / raita', 'Big salad first: cucumber, carrot, radish, onion + lemon'] },
  { tag: 'SNACK', emoji: '🥣', grad: '#4facfe,#00f2fe', time: '5:00 PM · Evening', name: 'Chai-Time Swap', kcal: 205, pro: '24g',
    items: ['200g hung curd / Greek yogurt + cinnamon', '20g roasted chana', 'Chai: 1 cup, less sugar → zero sugar by Week 3'] },
  { tag: 'DINNER', emoji: '🥘', grad: '#a18cd1,#fbc2eb', time: 'By 8:00 PM · Dinner', name: 'No-Roti Protein Bowl', kcal: 450, pro: '37g',
    items: ['100g paneer tikka / bhurji', '30g soya chunks (dry weight) in the same masala', 'Big bowl sautéed veg OR tomato / mixed veg soup', 'No roti, no rice at night — this alone hits belly fat'] },
]

export default function MealPlan() {
  return (
    <>
      <div className="section-title"><span className="icon">🍽️</span> Daily Meal Plan — 1,950 kcal · 148g Protein <div className="line"></div></div>
      <div style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '16px', lineHeight: 1.7 }}>
        At 5′9″ / 82 kg with a desk job + 5 gym days, you burn roughly 2,450–2,550 kcal/day. Eating ~1,950 gives a ~550 kcal deficit →
        <strong style={{ color: 'var(--text)' }}> 0.5–0.7 kg fat loss per week</strong>. High protein keeps your muscle while the fat comes off.
        On rest Sunday, drop the pre-workout banana and have 1 roti instead of 2 at lunch.
      </div>
      <div className="meal-grid">
        {MEALS.map(m => (
          <div className="meal-card" key={m.tag}>
            <div className="meal-img-grad" style={{ background: `linear-gradient(135deg,${m.grad})`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              <span style={{ fontSize: '28px' }}>{m.emoji}</span>
              <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '18px', color: 'rgba(255,255,255,0.9)', letterSpacing: '0.1em' }}>{m.tag}</span>
            </div>
            <div className="meal-header">
              <div>
                <div className="meal-time">{m.time}</div>
                <div className="meal-name">{m.name}</div>
              </div>
              <div className="meal-macros">
                <div className="macro"><div className="macro-val cal">{m.kcal}</div><div className="macro-label">kcal</div></div>
                <div className="macro"><div className="macro-val pro">{m.pro}</div><div className="macro-label">protein</div></div>
              </div>
            </div>
            <div className="meal-body">
              <ul className="meal-items">{m.items.map(i => <li key={i}>{i}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>

      <div className="totals-bar">
        <div className="t-label">Daily Totals</div>
        <div className="t-vals">
          <div className="t-item"><div className="t-num">1,950</div><div className="t-sub">Calories</div></div>
          <div className="t-item"><div className="t-num">148g</div><div className="t-sub">Protein</div></div>
          <div className="t-item"><div className="t-num">~190g</div><div className="t-sub">Carbs</div></div>
          <div className="t-item"><div className="t-num">~60g</div><div className="t-sub">Fats</div></div>
        </div>
      </div>
    </>
  )
}
