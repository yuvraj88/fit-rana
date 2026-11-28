export default function Hero() {
  return (
    <div className="hero" id="hero">
      <canvas id="heroParticles"></canvas>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-tag">💍 Wedding-Ready Plan · Nov 30, 2026 – Jan 31, 2027 · 9 Weeks</div>
        <h1>
          <span className="hero-line">LOSE THE <span className="hl">BELLY</span></span><br />
          <span className="hero-line">FIT THE <span className="hl">SUIT</span></span>
        </h1>
        <div className="hero-stats">
          <div className="stat"><div className="stat-val" data-count="82" data-suffix="kg">82kg</div><div className="stat-label">Start · 5′9″</div></div>
          <div className="stat"><div className="stat-val" data-count="77" data-suffix="kg">77kg</div><div className="stat-label">Target</div></div>
          <div className="stat"><div className="stat-val" data-count="1950" data-comma="true">1,950</div><div className="stat-label">Daily Calories</div></div>
          <div className="stat"><div className="stat-val" data-count="148" data-suffix="g">148g</div><div className="stat-label">Daily Protein</div></div>
          <div className="stat"><div className="stat-val" data-count="10000" data-comma="true">10,000</div><div className="stat-label">Daily Steps (min)</div></div>
          <div className="stat"><div className="stat-val" style={{ color: '#f59e0b', textShadow: '0 0 16px rgba(245,158,11,0.6)' }}>JAN END</div><div className="stat-label">💍 Wedding</div></div>
        </div>
      </div>
    </div>
  )
}
