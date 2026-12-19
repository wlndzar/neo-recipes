import { useMemo } from 'react';
import { colorOf } from '../lib/utils.js';

export default function CategoryBars({ recipes }) {
  const counts = useMemo(() => {
    const totals = {};
    for (const recipe of recipes) totals[recipe.category] = (totals[recipe.category] ?? 0) + 1;
    return Object.entries(totals).sort((a, b) => b[1] - a[1]);
  }, [recipes]);
  const max = counts[0]?.[1] ?? 1;

  if (!counts.length) return <p className="muted">Tambahkan resep untuk melihat statistik kategori.</p>;

  return (
    <ul className="bars">
      {counts.map(([category, count]) => (
        <li className="bar-row" key={category}>
          <span>{category}</span>
          <div className="bar-track" role="img" aria-label={`${category}: ${count} resep`}>
            <div className={`bar-fill bg-${colorOf(category)}`} style={{ width: `${(count / max) * 100}%` }}>{count}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
