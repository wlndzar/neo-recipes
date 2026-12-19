import { useEffect, useLayoutEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import { useToast } from './components/Toast.jsx';
import { initialRecipes } from './data/recipes.js';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { newId } from './lib/utils.js';
import Dashboard from './pages/Dashboard.jsx';
import Explore from './pages/Explore.jsx';
import ManageRecipes from './pages/ManageRecipes.jsx';
import NotFound from './pages/NotFound.jsx';
import RecipeDetail from './pages/RecipeDetail.jsx';
import RecipeFormPage from './pages/RecipeFormPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';

const themeKey = 'dapur-neo.theme';
export const storageKey = 'dapur-neo.collection.v1';

function initialTheme() {
  try {
    const saved = localStorage.getItem(themeKey);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch { /* abaikan */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme);
  const [recipes, setRecipes, storageError] = useLocalStorage(storageKey, initialRecipes);
  const { pathname } = useLocation();
  const toast = useToast();

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg);
  }, [theme]);

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem(themeKey, next); } catch { /* tema tetap berlaku sesi ini */ }
  }

  function saveRecipe(draft, id) {
    if (id) {
      setRecipes((list) => list.map((r) => (r.id === id ? { ...r, ...draft } : r)));
      return id;
    }
    const created = { ...draft, id: newId(), favorite: false };
    setRecipes((list) => [created, ...list]);
    return created.id;
  }

  function removeRecipe(id) {
    const index = recipes.findIndex((r) => r.id === id);
    const removed = recipes[index];
    if (!removed) return;
    setRecipes((list) => list.filter((r) => r.id !== id));
    toast(`“${removed.name}” dihapus`, {
      tone: 'info',
      action: {
        label: 'Urungkan',
        run: () => setRecipes((list) => (list.some((r) => r.id === id) ? list
          : [...list.slice(0, index), removed, ...list.slice(index)])),
      },
    });
  }

  function toggleFavorite(id) {
    const target = recipes.find((r) => r.id === id);
    if (!target) return;
    setRecipes((list) => list.map((r) => (r.id === id ? { ...r, favorite: !r.favorite } : r)));
    toast(target.favorite ? 'Dihapus dari favorit' : 'Ditambahkan ke favorit', { tone: 'info' });
  }

  return (
    <Layout theme={theme} onToggleTheme={toggleTheme} count={recipes.length}>
      {storageError && (
        <p className="nb-card bg-red" role="alert" style={{ padding: '.8rem 1rem', marginBottom: '1.25rem', fontWeight: 700 }}>
          Penyimpanan browser tidak tersedia. Perubahan akan hilang saat halaman dimuat ulang.
        </p>
      )}
      <Routes>
        <Route path="/" element={<Dashboard recipes={recipes} onSave={saveRecipe} />} />
        <Route path="/explore" element={<Explore recipes={recipes} onToggleFavorite={toggleFavorite} />} />
        <Route path="/explore/:id" element={<RecipeDetail recipes={recipes} onToggleFavorite={toggleFavorite} />} />
        <Route path="/manage" element={<ManageRecipes recipes={recipes} onRemove={removeRecipe} />} />
        <Route path="/recipe/new" element={<RecipeFormPage recipes={recipes} onSave={saveRecipe} />} />
        <Route path="/recipe/:id/edit" element={<RecipeFormPage recipes={recipes} onSave={saveRecipe} />} />
        <Route path="/settings" element={<SettingsPage recipes={recipes} onReplace={setRecipes} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
