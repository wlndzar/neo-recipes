import { Pencil, Plus, Trash2, NotebookPen } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import EmptyState from '../components/EmptyState.jsx';
import RecipePhoto from '../components/RecipePhoto.jsx';
import { colorOf } from '../lib/utils.js';

export default function ManageRecipes({ recipes, onRemove }) {
  const [target, setTarget] = useState(null);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Kelola</h1>
          <p className="muted" style={{ marginTop: '.5rem' }}>Ubah atau hapus resep di koleksimu.</p>
        </div>
        <Link to="/recipe/new" className="btn btn-pink"><Plus size={18} aria-hidden="true" /> Tambah resep</Link>
      </div>

      {recipes.length ? (
        <ul className="stack-list">
          {recipes.map((recipe) => (
            <li key={recipe.id} className="nb-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '.75rem', flexWrap: 'wrap' }}>
              <RecipePhoto recipe={recipe} className="thumb" />
              <div style={{ flex: '1 1 200px', minWidth: 0 }}>
                <Link to={`/explore/${recipe.id}`} style={{ fontWeight: 800, fontSize: '1.1rem' }}>{recipe.name}</Link>
                <div className="tag-list" style={{ marginTop: '.35rem' }}>
                  <span className={`badge bg-${colorOf(recipe.category)}`}>{recipe.category}</span>
                  <span className="badge">{recipe.minutes} mnt</span>
                  {recipe.favorite && <span className="badge bg-pink">Favorit</span>}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '.6rem' }}>
                <Link to={`/recipe/${recipe.id}/edit`} className="btn btn-sm" aria-label={`Edit ${recipe.name}`}><Pencil size={15} aria-hidden="true" /> Edit</Link>
                <button type="button" className="btn btn-sm btn-danger" aria-label={`Hapus ${recipe.name}`} onClick={() => setTarget(recipe)}><Trash2 size={15} aria-hidden="true" /> Hapus</button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState icon={NotebookPen} title="Belum ada resep" description="Mulai dengan menambahkan resep pertamamu.">
          <Link to="/recipe/new" className="btn btn-pink">Tambah resep</Link>
        </EmptyState>
      )}

      <ConfirmDialog
        open={Boolean(target)}
        title="Hapus resep ini?"
        description={target ? `“${target.name}” akan dihapus dari koleksi. Kamu masih bisa mengurungkannya sesaat setelah dihapus.` : ''}
        onCancel={() => setTarget(null)}
        onConfirm={() => { onRemove(target.id); setTarget(null); }}
      />
    </div>
  );
}
