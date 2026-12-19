import { Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { colorOf } from '../lib/utils.js';
import FavoriteButton from './FavoriteButton.jsx';
import RecipePhoto from './RecipePhoto.jsx';

export default function RecipeCard({ recipe, onToggleFavorite, layout = 'grid' }) {
  return (
    <article className={`nb-card recipe-card ${layout === 'list' ? 'row' : ''}`}>
      <RecipePhoto recipe={recipe} className="photo" />
      <FavoriteButton recipe={recipe} onToggle={onToggleFavorite} className="fav-btn" />
      <div className="recipe-card-body">
        <div className="tag-list">
          <span className={`badge bg-${colorOf(recipe.category)}`}>{recipe.category}</span>
          <span className="badge"><Clock3 size={13} aria-hidden="true" />{recipe.minutes} mnt</span>
        </div>
        <h3>
          <Link className="card-link" to={`/explore/${recipe.id}`}>{recipe.name}</Link>
        </h3>
      </div>
    </article>
  );
}
