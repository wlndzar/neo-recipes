import { ArrowLeft, ChefHat, Clock3, Link2, Pencil } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CookingMode from '../components/CookingMode.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FavoriteButton from '../components/FavoriteButton.jsx';
import RecipePhoto from '../components/RecipePhoto.jsx';
import { useToast } from '../components/Toast.jsx';
import { colorOf, lines } from '../lib/utils.js';

function Detail({ recipe, onToggleFavorite }) {
  const ingredients = lines(recipe.ingredients);
  const steps = lines(recipe.instructions);
  const [haveIngredients, setHave] = useState(() => new Set());
  const [doneSteps, setDone] = useState(() => new Set());
  const [cooking, setCooking] = useState(false);
  const toast = useToast();

  const flip = (setter) => (index) => setter((current) => {
    const next = new Set(current);
    if (next.has(index)) next.delete(index); else next.add(index);
    return next;
  });
  const toggleIngredient = flip(setHave);
  const toggleStep = flip(setDone);
  const ready = ingredients.length ? Math.round((haveIngredients.size / ingredients.length) * 100) : 0;

  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast('Tautan resep disalin');
    } catch {
      toast('Tidak bisa menyalin tautan', { tone: 'error' });
    }
  }

  return (
    <div className="page">
      <Link to="/explore" className="btn btn-sm" style={{ width: 'fit-content' }}><ArrowLeft size={16} aria-hidden="true" /> Koleksi</Link>

      <div className="detail-grid">
        <aside className="sticky-col" style={{ display: 'grid', gap: '1rem' }}>
          <div className="nb-card" style={{ overflow: 'hidden', position: 'relative' }}>
            <RecipePhoto recipe={recipe} className="photo" eager />
          </div>
          <div style={{ display: 'grid', gap: '.75rem' }}>
            <button type="button" className="btn btn-primary" onClick={() => setCooking(true)} disabled={!steps.length}>
              <ChefHat size={18} aria-hidden="true" /> Mulai mode masak
            </button>
            <div style={{ display: 'flex', gap: '.75rem' }}>
              <Link to={`/recipe/${recipe.id}/edit`} className="btn" style={{ flex: 1 }}><Pencil size={16} aria-hidden="true" /> Edit</Link>
              <button type="button" className="btn" style={{ flex: 1 }} onClick={share}><Link2 size={16} aria-hidden="true" /> Bagikan</button>
            </div>
          </div>
        </aside>

        <div style={{ display: 'grid', gap: '1.5rem' }}>
          <header style={{ display: 'grid', gap: '.9rem' }}>
            <div className="tag-list">
              <span className={`badge bg-${colorOf(recipe.category)}`}>{recipe.category}</span>
              <span className="badge"><Clock3 size={13} aria-hidden="true" />{recipe.minutes} menit</span>
              <span className="badge">{ingredients.length} bahan</span>
              <span className="badge">{steps.length} langkah</span>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <h1 className="page-title" style={{ fontSize: 'clamp(2rem, 6vw, 3.4rem)' }}>{recipe.name}</h1>
              <FavoriteButton recipe={recipe} onToggle={onToggleFavorite} />
            </div>
          </header>

          <section className="nb-card pad" aria-labelledby="bahan" style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <h2 id="bahan" className="section-title">Bahan</h2>
              <span className="mono" style={{ fontWeight: 700 }}>{haveIngredients.size}/{ingredients.length} siap</span>
            </div>
            <div className="progress" role="progressbar" aria-label="Bahan yang sudah siap" aria-valuemin={0} aria-valuemax={100} aria-valuenow={ready}><span style={{ width: `${ready}%` }} /></div>
            <ul className="stack-list">
              {ingredients.map((item, i) => (
                <li key={i}>
                  <label className="check"><input type="checkbox" checked={haveIngredients.has(i)} onChange={() => toggleIngredient(i)} /><span className="check-text">{item}</span></label>
                </li>
              ))}
            </ul>
          </section>

          <section className="nb-card pad" aria-labelledby="langkah" style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <h2 id="langkah" className="section-title">Langkah memasak</h2>
              <span className="mono" style={{ fontWeight: 700 }}>{doneSteps.size}/{steps.length} selesai</span>
            </div>
            <ol className="stack-list">
              {steps.map((step, i) => (
                <li key={i}>
                  <label className="check">
                    <span className="step-num" aria-hidden="true">{i + 1}</span>
                    <input type="checkbox" className="sr-only" checked={doneSteps.has(i)} onChange={() => toggleStep(i)} />
                    <span className="check-text" style={{ paddingTop: '.2rem' }}>{step}</span>
                  </label>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>

      {cooking && <CookingMode recipe={recipe} onClose={() => setCooking(false)} />}
    </div>
  );
}

export default function RecipeDetail({ recipes, onToggleFavorite }) {
  const { id } = useParams();
  const recipe = recipes.find((r) => r.id === id);
  if (!recipe) {
    return (
      <div className="page">
        <EmptyState icon={ChefHat} title="Resep tidak ditemukan" description="Resep ini mungkin sudah dihapus atau tautannya salah.">
          <Link to="/explore" className="btn btn-primary">Kembali ke koleksi</Link>
        </EmptyState>
      </div>
    );
  }
  return <Detail key={recipe.id} recipe={recipe} onToggleFavorite={onToggleFavorite} />;
}
