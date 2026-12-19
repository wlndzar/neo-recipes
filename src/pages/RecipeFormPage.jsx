import { ArrowLeft, Minus, Plus, Save } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import RecipePhoto from '../components/RecipePhoto.jsx';
import { useToast } from '../components/Toast.jsx';
import { recipeCategories } from '../data/recipes.js';
import { colorOf, isPhotoUrl } from '../lib/utils.js';
import NotFound from './NotFound.jsx';

const empty = { name: '', category: 'Indonesia', minutes: 20, ingredients: '', instructions: '', imageUrl: '' };

function validate(draft) {
  const errors = {};
  if (!draft.name.trim()) errors.name = 'Nama resep wajib diisi.';
  else if (draft.name.trim().length > 80) errors.name = 'Maksimal 80 karakter.';
  const minutes = Number(draft.minutes);
  if (!Number.isInteger(minutes) || minutes < 1) errors.minutes = 'Durasi harus bilangan bulat minimal 1.';
  if (!draft.ingredients.trim()) errors.ingredients = 'Isi minimal satu bahan.';
  if (!draft.instructions.trim()) errors.instructions = 'Isi minimal satu langkah.';
  if (draft.imageUrl.trim() && !isPhotoUrl(draft.imageUrl.trim())) errors.imageUrl = 'Gunakan URL foto yang diawali https://';
  return errors;
}

function Form({ recipe, onSave }) {
  const navigate = useNavigate();
  const toast = useToast();
  const [draft, setDraft] = useState(recipe ? { ...empty, ...recipe, imageUrl: recipe.imageUrl ?? '' } : empty);
  const [errors, setErrors] = useState({});
  const [previewFailed, setPreviewFailed] = useState(false);
  const editing = Boolean(recipe);

  const set = (key) => (event) => setDraft((d) => ({ ...d, [key]: event.target.value }));
  const step = (delta) => setDraft((d) => ({ ...d, minutes: Math.max(1, (Number(d.minutes) || 0) + delta) }));
  const err = (key) => ({ 'aria-invalid': errors[key] ? 'true' : undefined, 'aria-describedby': errors[key] ? `${key}-err` : undefined });
  const Err = ({ k }) => (errors[k] ? <p id={`${k}-err`} className="error-text" role="alert">{errors[k]}</p> : null);

  function submit(event) {
    event.preventDefault();
    const found = validate(draft);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    const clean = {
      name: draft.name.trim(),
      category: draft.category,
      minutes: Number(draft.minutes),
      ingredients: draft.ingredients.trim(),
      instructions: draft.instructions.trim(),
      ...(draft.imageUrl.trim() ? { imageUrl: draft.imageUrl.trim() } : { imageUrl: undefined }),
    };
    const id = onSave(clean, recipe?.id);
    toast(editing ? 'Perubahan disimpan' : 'Resep baru ditambahkan');
    navigate(`/explore/${id}`);
  }

  const previewUrl = isPhotoUrl(draft.imageUrl.trim()) ? draft.imageUrl.trim() : '';

  return (
    <div className="page">
      <Link to={editing ? `/explore/${recipe.id}` : '/manage'} className="btn btn-sm" style={{ width: 'fit-content' }}>
        <ArrowLeft size={16} aria-hidden="true" /> Kembali
      </Link>
      <h1 className="page-title">{editing ? 'Edit resep' : 'Resep baru'}</h1>

      <div className="detail-grid" style={{ gridTemplateColumns: undefined }}>
        <form className="nb-card pad" onSubmit={submit} noValidate style={{ display: 'grid', gap: '1.25rem' }}>
          <div className="field">
            <label htmlFor="name">Nama resep</label>
            <input id="name" className="input" value={draft.name} onChange={set('name')} placeholder="mis. Nasi Goreng Spesial" maxLength={90} {...err('name')} />
            <Err k="name" />
          </div>

          <div className="field">
            <span className="label" id="cat-label">Kategori</span>
            <div role="radiogroup" aria-labelledby="cat-label" className="tag-list">
              {recipeCategories.map((c) => (
                <button key={c} type="button" role="radio" aria-checked={draft.category === c} className="chip" onClick={() => setDraft((d) => ({ ...d, category: c }))}>{c}</button>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="minutes">Durasi (menit)</label>
            <div style={{ display: 'flex', gap: '.6rem', alignItems: 'center' }}>
              <button type="button" className="btn btn-icon" aria-label="Kurangi durasi" onClick={() => step(-5)}><Minus size={18} aria-hidden="true" /></button>
              <input id="minutes" type="number" inputMode="numeric" min="1" className="input" style={{ textAlign: 'center', maxWidth: 140 }} value={draft.minutes} onChange={set('minutes')} {...err('minutes')} />
              <button type="button" className="btn btn-icon" aria-label="Tambah durasi" onClick={() => step(5)}><Plus size={18} aria-hidden="true" /></button>
            </div>
            <Err k="minutes" />
          </div>

          <div className="field">
            <label htmlFor="ingredients">Bahan</label>
            <textarea id="ingredients" className="input" value={draft.ingredients} onChange={set('ingredients')} placeholder={'2 butir telur\n1 sdm kecap manis'} {...err('ingredients')} />
            <p className="hint">Satu bahan per baris.</p>
            <Err k="ingredients" />
          </div>

          <div className="field">
            <label htmlFor="instructions">Langkah memasak</label>
            <textarea id="instructions" className="input" value={draft.instructions} onChange={set('instructions')} placeholder={'Tumis bawang sampai harum.\nMasukkan nasi dan aduk rata.'} {...err('instructions')} />
            <p className="hint">Satu langkah per baris. Langkah dipakai di mode masak.</p>
            <Err k="instructions" />
          </div>

          <div className="field">
            <label htmlFor="imageUrl">URL foto (opsional)</label>
            <input id="imageUrl" type="url" className="input" value={draft.imageUrl} onChange={(e) => { setPreviewFailed(false); set('imageUrl')(e); }} placeholder="https://…" {...err('imageUrl')} />
            <Err k="imageUrl" />
            {previewFailed && <p className="error-text" role="status">Foto tidak bisa dimuat dari URL ini.</p>}
          </div>

          <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
            <button type="submit" className="btn btn-primary"><Save size={18} aria-hidden="true" /> {editing ? 'Simpan perubahan' : 'Simpan resep'}</button>
            <Link to={editing ? `/explore/${recipe.id}` : '/manage'} className="btn">Batal</Link>
          </div>
        </form>

        <aside className="sticky-col" aria-label="Pratinjau" style={{ display: 'grid', gap: '.75rem' }}>
          <p className="mono" style={{ fontWeight: 700 }}>PRATINJAU KARTU</p>
          <article className="nb-card recipe-card" style={{ pointerEvents: 'none' }}>
            <RecipePhoto key={previewUrl} recipe={{ id: recipe?.id, category: draft.category, imageUrl: previewUrl }} className="photo" onError={() => setPreviewFailed(true)} />
            <div className="recipe-card-body">
              <div className="tag-list">
                <span className={`badge bg-${colorOf(draft.category)}`}>{draft.category}</span>
                <span className="badge">{Number(draft.minutes) || 0} mnt</span>
              </div>
              <h3>{draft.name.trim() || 'Nama resepmu'}</h3>
            </div>
          </article>
        </aside>
      </div>
    </div>
  );
}

export default function RecipeFormPage({ recipes, onSave }) {
  const { id } = useParams();
  const recipe = id ? recipes.find((r) => r.id === id) : undefined;
  if (id && !recipe) return <NotFound />;
  return <Form key={id ?? 'new'} recipe={recipe} onSave={onSave} />;
}
