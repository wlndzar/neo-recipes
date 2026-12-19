import { BookmarkPlus, ChevronDown, Clock3, RefreshCw, WifiOff } from 'lucide-react';
import { useEffect, useState } from 'react';
import EmptyState from './EmptyState.jsx';
import RecipePhoto from './RecipePhoto.jsx';
import { useToast } from './Toast.jsx';

const endpoint = 'https://dummyjson.com/recipes?limit=3';

function mapCategory(cuisine = '') {
  if (/ital/i.test(cuisine)) return 'Italia';
  if (/indo/i.test(cuisine)) return 'Indonesia';
  if (/asia|japan|chin|thai|korea/i.test(cuisine)) return 'Asia Timur';
  return 'Lainnya';
}

function Card({ recipe, onSave }) {
  const minutes = (recipe.prepTimeMinutes ?? 0) + (recipe.cookTimeMinutes ?? 0);
  return (
    <article className="nb-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <RecipePhoto recipe={{ imageUrl: recipe.image, category: mapCategory(recipe.cuisine) }} className="photo" />
      <div style={{ padding: '1rem', display: 'grid', gap: '.7rem', borderTop: '3px solid var(--line)' }}>
        <div className="tag-list">
          <span className="badge bg-blue">{recipe.cuisine}</span>
          <span className="badge"><Clock3 size={13} aria-hidden="true" />{minutes} mnt</span>
        </div>
        <h3 style={{ fontSize: '1.2rem' }}>{recipe.name}</h3>
        <details>
          <summary className="btn btn-sm" style={{ listStyle: 'none', width: 'fit-content' }}>
            Bahan &amp; langkah <ChevronDown size={16} aria-hidden="true" />
          </summary>
          <h4 style={{ margin: '.9rem 0 .3rem' }}>Bahan</h4>
          <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>{recipe.ingredients.map((x, i) => <li key={i}>{x}</li>)}</ul>
          <h4 style={{ margin: '.9rem 0 .3rem' }}>Langkah</h4>
          <ol style={{ margin: 0, paddingLeft: '1.2rem' }}>{recipe.instructions.map((x, i) => <li key={i}>{x}</li>)}</ol>
        </details>
        <button type="button" className="btn btn-sm btn-green" onClick={() => onSave({
          name: recipe.name,
          category: mapCategory(recipe.cuisine),
          minutes: Math.max(1, minutes),
          ingredients: recipe.ingredients.join('\n'),
          instructions: recipe.instructions.join('\n'),
          ...(recipe.image?.startsWith('https://') ? { imageUrl: recipe.image } : {}),
        })}>
          <BookmarkPlus size={16} aria-hidden="true" /> Simpan ke koleksi
        </button>
      </div>
    </article>
  );
}

export default function Recommendations({ onSave }) {
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState('loading');
  const [recipes, setRecipes] = useState([]);
  const toast = useToast();

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timeout = setTimeout(() => controller.abort(), 8000);

    (async () => {
      try {
        const response = await fetch(endpoint, { signal: controller.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (!Array.isArray(data.recipes) || !data.recipes.every((r) =>
          r && typeof r.name === 'string' && Array.isArray(r.ingredients) && Array.isArray(r.instructions),
        )) throw new Error('Format respons tidak sesuai');
        if (active) { setRecipes(data.recipes); setStatus('success'); }
      } catch {
        if (active) setStatus('error');
      } finally {
        clearTimeout(timeout);
      }
    })();

    return () => { active = false; clearTimeout(timeout); controller.abort(); };
  }, [attempt]);

  return (
    <section aria-labelledby="inspirasi" style={{ display: 'grid', gap: '1.1rem' }}>
      <div>
        <h2 id="inspirasi" className="section-title">Inspirasi memasak</h2>
        <p className="muted" style={{ marginTop: '.7rem' }}>Tiga ide baru dari DummyJSON. Suka? Simpan langsung ke koleksimu.</p>
      </div>
      {status === 'loading' && (
        <>
          <p className="sr-only" role="status">Memuat inspirasi resep…</p>
          <div className="grid-3" aria-hidden="true">{[1, 2, 3].map((n) => <div key={n} className="nb-card skeleton" />)}</div>
        </>
      )}
      {status === 'error' && (
        <EmptyState icon={WifiOff} title="Inspirasi belum tersedia" description="Koneksi bermasalah. Koleksimu tetap bisa dipakai seperti biasa.">
          <button type="button" className="btn btn-primary" onClick={() => { setStatus('loading'); setAttempt((n) => n + 1); }}>
            <RefreshCw size={16} aria-hidden="true" /> Coba lagi
          </button>
        </EmptyState>
      )}
      {status === 'success' && (
        <div className="grid-3">
          {recipes.map((recipe) => (
            <Card key={recipe.id} recipe={recipe} onSave={(draft) => { onSave(draft); toast(`“${recipe.name}” disimpan ke koleksi`); }} />
          ))}
        </div>
      )}
    </section>
  );
}
