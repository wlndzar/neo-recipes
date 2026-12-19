import { LayoutGrid, List, RotateCcw, Search, SearchX, Heart } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import RecipeCard from '../components/RecipeCard.jsx';
import { recipeCategories } from '../data/recipes.js';

const sorters = {
  terbaru: { label: 'Terbaru', fn: () => 0 },
  nama: { label: 'Nama A–Z', fn: (a, b) => a.name.localeCompare(b.name, 'id') },
  cepat: { label: 'Tercepat', fn: (a, b) => a.minutes - b.minutes },
  lama: { label: 'Terlama', fn: (a, b) => b.minutes - a.minutes },
};

export default function Explore({ recipes, onToggleFavorite }) {
  const [params, setParams] = useSearchParams();
  const [layout, setLayout] = useState('grid');
  const searchRef = useRef(null);
  const q = params.get('q') ?? '';
  const category = params.get('kategori') ?? '';
  const onlyFav = params.get('favorit') === '1';
  const sort = sorters[params.get('urut')] ? params.get('urut') : 'terbaru';

  function update(key, value) {
    setParams((current) => {
      const next = new URLSearchParams(current);
      if (value) next.set(key, value); else next.delete(key);
      return next;
    }, { replace: true });
  }

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === '/' && !/input|textarea|select/i.test(document.activeElement?.tagName)) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return recipes
      .filter((r) => (!term || `${r.name} ${r.ingredients} ${r.category}`.toLowerCase().includes(term))
        && (!category || r.category === category)
        && (!onlyFav || r.favorite))
      .sort(sorters[sort].fn);
  }, [recipes, q, category, onlyFav, sort]);

  const filtered = Boolean(q || category || onlyFav);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Koleksi</h1>
          <p className="muted" style={{ marginTop: '.5rem' }}>{results.length} dari {recipes.length} resep</p>
        </div>
      </div>

      <section className="nb-card pad" aria-label="Pencarian dan filter" style={{ display: 'grid', gap: '1rem' }}>
        <div style={{ display: 'grid', gap: '.75rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          <div className="field" style={{ position: 'relative', gridColumn: 'span 2' }}>
            <label htmlFor="q">Cari nama atau bahan <span className="mono muted">(tekan /)</span></label>
            <Search size={18} aria-hidden="true" style={{ position: 'absolute', left: 14, bottom: 15 }} />
            <input ref={searchRef} id="q" type="search" className="input" style={{ paddingLeft: '2.6rem' }} placeholder="mis. tomat, telur, soto…" value={q} onChange={(e) => update('q', e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="urut">Urutkan</label>
            <select id="urut" className="input" value={sort} onChange={(e) => update('urut', e.target.value === 'terbaru' ? '' : e.target.value)}>
              {Object.entries(sorters).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.6rem', alignItems: 'center' }}>
          <button type="button" className="chip" aria-pressed={!category} onClick={() => update('kategori', '')}>Semua</button>
          {recipeCategories.map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => update('kategori', category === c ? '' : c)}>{c}</button>
          ))}
          <button type="button" className="chip" aria-pressed={onlyFav} onClick={() => update('favorit', onlyFav ? '' : '1')}>
            <Heart size={15} aria-hidden="true" /> Favorit saja
          </button>
          <span style={{ marginLeft: 'auto', display: 'flex', gap: '.5rem' }}>
            <button type="button" className="btn btn-sm btn-icon" aria-pressed={layout === 'grid'} aria-label="Tampilan kartu" onClick={() => setLayout('grid')} style={layout === 'grid' ? { background: 'var(--yellow)', color: 'var(--on-accent)' } : undefined}><LayoutGrid size={16} aria-hidden="true" /></button>
            <button type="button" className="btn btn-sm btn-icon" aria-pressed={layout === 'list'} aria-label="Tampilan daftar" onClick={() => setLayout('list')} style={layout === 'list' ? { background: 'var(--yellow)', color: 'var(--on-accent)' } : undefined}><List size={16} aria-hidden="true" /></button>
          </span>
        </div>
      </section>

      {results.length > 0 ? (
        <section aria-label="Daftar resep" className={layout === 'grid' ? 'grid-cards' : ''} style={layout === 'list' ? { display: 'grid', gap: '1rem' } : undefined}>
          {results.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} layout={layout} onToggleFavorite={onToggleFavorite} />)}
        </section>
      ) : (
        <EmptyState
          icon={SearchX}
          title={filtered ? 'Tidak ada resep yang cocok' : 'Koleksimu masih kosong'}
          description={filtered ? 'Coba kata kunci lain atau reset filter.' : 'Tambahkan resep pertamamu dan mulai memasak.'}
        >
          {filtered
            ? <button type="button" className="btn btn-primary" onClick={() => setParams({}, { replace: true })}><RotateCcw size={16} aria-hidden="true" /> Reset filter</button>
            : <Link to="/recipe/new" className="btn btn-pink">Tambah resep</Link>}
        </EmptyState>
      )}
    </div>
  );
}
