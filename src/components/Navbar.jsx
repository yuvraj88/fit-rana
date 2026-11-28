export default function Navbar({ isDark, toggleTheme }) {
  const links = [
    { href: '#today', label: '✅ Today' },
    { href: '#reminders', label: '🔔 Reminders' },
    { href: '#roadmap', label: 'Roadmap' },
    { href: '#workout', label: 'Workout' },
    { href: '#calendar', label: 'Calendar' },
    { href: '#core', label: 'Core' },
    { href: '#meals', label: 'Meals' },
    { href: '#belly', label: '🎯 Belly Fat' },
    { href: '#tracker', label: 'Tracker' },
    { href: '#water', label: 'Water' },
    { href: '#rules', label: 'Rules' },
    { href: '#salads', label: 'Salads' },
    { href: '#rotation', label: 'Rotation' },
    { href: '#drinks', label: 'Drinks' },
    { href: '#supplements', label: 'Supps' },
    { href: '#grocery', label: 'Grocery' },
    { href: '#sleep', label: 'Sleep' },
    { href: '#mindset', label: 'Mindset' },
    { href: '#faq', label: 'FAQ' },
    { href: '#relaxation', label: 'Relax' },
  ]

  return (
    <nav className="navbar">
      <a className="navbar-brand" href="#hero">FIT RANA</a>
      <div className="navbar-links">
        {links.map(l => (
          <a key={l.href} className="navbar-link" href={l.href}>{l.label}</a>
        ))}
      </div>
      <button className="navbar-theme-btn" onClick={toggleTheme}>
        {isDark ? '☀️ Light' : '🌙 Dark'}
      </button>
    </nav>
  )
}
