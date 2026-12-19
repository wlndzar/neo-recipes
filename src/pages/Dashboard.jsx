import { ArrowRight, BookOpen, ChevronRight, Clock3, Dices, Heart } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import heroPhoto from '../assets/nasi-goreng-hero.webp';
import CategoryBars from '../components/CategoryBars.jsx';
import EmptyState from '../components/EmptyState.jsx';
import RecipePhoto from '../components/RecipePhoto.jsx';
import Recommendations from '../components/Recommendations.jsx';
import StatCard from '../components/StatCard.jsx';
import { colorOf, greeting } from '../lib/utils.js';

export default function Dashboard({ recipes, onSave }) {
  const favorites = recipes.filter((r) => r.favorite);
  const average = recipes.length ? Math.round(recipes.reduce((s, r) => s + r.minutes, 0) / recipes.length) : null;
  const [pickId, setPickId] = useState(null);
  const pick = recipes.find((r) => r.id === pickId);

  function shuffle() {
    const pool = recipes.filter((r) => r.id !== pickId);
    const choice = pool[Math.floor(Math.random() * pool.length)] ?? recipes[0];
    setPickId(choice?.id ?? null);
  }

  const ticker = ['MASAK', 'CATAT', 'FAVORIT', 'ULANGI', 'NIKMATI'];

  return (
    <div className="page">
      <section className="nb-card hero" aria-labelledby="hero-title">
        <img src={heroPhoto} alt="" className="hero-img" fetchPriority="high" />
        <span className="sticker">{recipes.length} RESEP ✦</span>
        <div className="hero-body">
          <p className="mono" style={{ fontWeight: 700 }}>{greeting().toUpperCase()}, CHEF!</p>
          <h1 id="hero-title" className="hero-title">Mau masak apa hari ini?</h1>
          <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
            <Link to="/explore" className="btn btn-primary">Buka koleksi <ArrowRight size={18} aria-hidden="true" /></Link>
            <button type="button" className="btn btn-pink" onClick={shuffle} disabled={!recipes.length}>
              <Dices size={18} aria-hidden="true" /> Kocok ide
            </button>
          </div>
        </div>
      </section>

      {pick && (
        <section className={`nb-card bg-${colorOf(pick.category)}`} aria-live="polite" style={{ padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <RecipePhoto recipe={pick} className="thumb big" />
          <div style={{ flex: 1, minWidth: 200 }}>
            <p className="mono" style={{ fontSize: '.75rem', fontWeight: 700 }}>HARI INI KAMU MASAK…</p>
            <h2 style={{ fontSize: '1.8rem' }}>{pick.name}</h2>
            <p>{pick.category} · {pick.minutes} menit</p>
          </div>
          <Link to={`/explore/${pick.id}`} className="btn">Lihat resep <ArrowRight size={16} aria-hidden="true" /></Link>
        </section>
      )}

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((word, i) => <span key={i}>{word} ✦</span>)}
        </div>
      </div>

      <section className="grid-3" aria-label="Ringkasan koleksi">
        <StatCard label="Resep tersimpan" value={recipes.length} icon={BookOpen} tone="blue" />
        <StatCard label="Resep favorit" value={favorites.length} icon={Heart} tone="pink" />
        <StatCard label="Rata-rata durasi" value={average ?? '—'} unit={average !== null ? 'menit' : ''} icon={Clock3} tone="green" />
      </section>

      <div style={{ display: 'grid', gap: '1.25rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        <section className="nb-card pad" aria-labelledby="kategori" style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
          <h2 id="kategori" style={{ fontSize: '1.5rem' }}>Resep per kategori</h2>
          <CategoryBars recipes={recipes} />
        </section>

        <section className="nb-card pad" aria-labelledby="fav" style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '.5rem' }}>
            <h2 id="fav" style={{ fontSize: '1.5rem' }}>Favoritmu</h2>
            {favorites.length > 0 && <Link to="/explore?favorit=1" className="btn btn-sm">Semua <ArrowRight size={14} aria-hidden="true" /></Link>}
          </div>
          {favorites.length ? (
            <ul className="stack-list">
              {favorites.slice(0, 3).map((r) => (
                <li key={r.id}>
                  <Link to={`/explore/${r.id}`} className="nb-card" style={{ display: 'flex', alignItems: 'center', gap: '.8rem', padding: '.5rem', textDecoration: 'none', boxShadow: '3px 3px 0 var(--line)' }}>
                    <RecipePhoto recipe={r} className="thumb" />
                    <span style={{ flex: 1 }}><strong>{r.name}</strong><br /><small className="muted">{r.category} · {r.minutes} menit</small></span>
                    <ChevronRight size={20} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : <p className="muted">Belum ada favorit. Ketuk ikon hati pada resep yang ingin kamu temukan lagi.</p>}
        </section>
      </div>

      <Recommendations onSave={onSave} />
    </div>
  );
}
