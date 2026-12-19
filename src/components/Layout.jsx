import { BookOpen, ChefHat, Home, Moon, Plus, Settings, Sun, Wrench } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';

const links = [
  { to: '/', label: 'Beranda', icon: Home, end: true },
  { to: '/explore', label: 'Koleksi', icon: BookOpen },
  { to: '/manage', label: 'Kelola', icon: Wrench },
  { to: '/settings', label: 'Setelan', icon: Settings },
];

function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Dapur Neo, ke beranda">
      <span className="logo-mark"><ChefHat size={24} aria-hidden="true" /></span>
      Dapur Neo
    </Link>
  );
}

function ThemeButton({ theme, onToggle, small }) {
  const dark = theme === 'dark';
  return (
    <button type="button" className={`btn ${small ? 'btn-sm btn-icon' : ''}`} onClick={onToggle} aria-label={dark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'}>
      {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
      {!small && (dark ? 'Mode terang' : 'Mode gelap')}
    </button>
  );
}

export default function Layout({ theme, onToggleTheme, count, children }) {
  return (
    <div className="shell">
      <a href="#content" className="skip-link btn btn-primary">Langsung ke konten</a>

      <aside className="sidebar">
        <Logo />
        <Link to="/recipe/new" className="btn btn-pink"><Plus size={18} aria-hidden="true" /> Tambah resep</Link>
        <nav aria-label="Navigasi utama" style={{ display: 'grid', gap: '.4rem' }}>
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className="side-link">
              <Icon size={20} aria-hidden="true" /> {label}
            </NavLink>
          ))}
        </nav>
        <div style={{ marginTop: 'auto', display: 'grid', gap: '.9rem' }}>
          <div className="nb-card bg-green" style={{ padding: '.9rem 1rem' }}>
            <span className="mono" style={{ fontSize: '.75rem', fontWeight: 700 }}>KOLEKSIMU</span>
            <p style={{ fontSize: '1.6rem', fontWeight: 800 }}>{count} resep</p>
          </div>
          <ThemeButton theme={theme} onToggle={onToggleTheme} />
        </div>
      </aside>

      <div>
        <header className="topbar">
          <Logo />
          <ThemeButton theme={theme} onToggle={onToggleTheme} small />
        </header>
        <main className="content" id="content" tabIndex={-1}>{children}</main>
      </div>

      <nav className="bottom-nav" aria-label="Navigasi utama (ponsel)">
        <NavLink to="/" end className="bn-link"><Home size={22} aria-hidden="true" />Beranda</NavLink>
        <NavLink to="/explore" className="bn-link"><BookOpen size={22} aria-hidden="true" />Koleksi</NavLink>
        <Link to="/recipe/new" className="bn-fab" aria-label="Tambah resep"><Plus size={30} strokeWidth={3} aria-hidden="true" /></Link>
        <NavLink to="/manage" className="bn-link"><Wrench size={22} aria-hidden="true" />Kelola</NavLink>
        <NavLink to="/settings" className="bn-link"><Settings size={22} aria-hidden="true" />Setelan</NavLink>
      </nav>
    </div>
  );
}
