import { Heart } from 'lucide-react';

export default function FavoriteButton({ recipe, onToggle, className = '' }) {
  return (
    <button
      type="button"
      className={`fav-toggle ${className}`}
      aria-pressed={recipe.favorite}
      aria-label={`Favorit: ${recipe.name}`}
      title={recipe.favorite ? 'Hapus dari favorit' : 'Tandai favorit'}
      onClick={() => onToggle(recipe.id)}
    >
      <Heart size={20} aria-hidden="true" />
    </button>
  );
}
