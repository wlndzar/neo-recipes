import { CookingPot } from 'lucide-react';
import { useState } from 'react';
import { colorOf, isPhotoUrl, samplePhotos } from '../lib/utils.js';

export default function RecipePhoto({ recipe, className = '', eager = false, onError }) {
  const customPhoto = isPhotoUrl(recipe.imageUrl) ? recipe.imageUrl : undefined;
  const samplePhoto = samplePhotos.get(recipe.id);
  const [failed, setFailed] = useState([]);
  const source = [customPhoto, samplePhoto].find((photo) => photo && !failed.includes(photo));

  return (
    <div className={`photo ${colorOf(recipe.category)} ${className}`}>
      <CookingPot size={34} aria-hidden="true" />
      {source && (
        <img
          key={source}
          src={source}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => {
            setFailed((current) => [...current, source]);
            if (source === customPhoto) onError?.();
          }}
        />
      )}
    </div>
  );
}
