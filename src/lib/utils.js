import bruschetta from '../assets/recipes/bruschetta-tomat.webp';
import gyoza from '../assets/recipes/gyoza-sayur.webp';
import nasiGoreng from '../assets/recipes/nasi-goreng.webp';
import pasta from '../assets/recipes/pasta-tomat.webp';
import soto from '../assets/recipes/soto-ayam.webp';
import tahu from '../assets/recipes/tahu-kecap.webp';

export const samplePhotos = new Map([
  ['nasi-goreng', nasiGoreng],
  ['bruschetta-tomat', bruschetta],
  ['gyoza-sayur', gyoza],
  ['pasta-tomat', pasta],
  ['soto-ayam', soto],
  ['tahu-kecap', tahu],
]);

// Warna aksen per kategori (nama variabel CSS di index.css).
export const categoryColors = {
  Indonesia: 'orange',
  Italia: 'green',
  'Asia Timur': 'pink',
  Lainnya: 'violet',
};

export const colorOf = (category) => categoryColors[category] ?? 'blue';

export function isPhotoUrl(value) {
  if (!value) return false;
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

export const lines = (text = '') => text.split('\n').map((line) => line.trim()).filter(Boolean);

export function newId() {
  return crypto.getRandomValues(new Uint32Array(3)).join('-');
}

export function greeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 11) return 'Selamat pagi';
  if (hour < 15) return 'Selamat siang';
  if (hour < 19) return 'Selamat sore';
  return 'Selamat malam';
}

// Memastikan data impor aman dipakai aplikasi.
export function normalizeRecipes(input) {
  if (!Array.isArray(input)) return null;
  const clean = input
    .filter((item) => item && typeof item.name === 'string' && item.name.trim())
    .map((item) => ({
      id: typeof item.id === 'string' && item.id ? item.id : newId(),
      name: item.name.trim().slice(0, 80),
      category: typeof item.category === 'string' && item.category ? item.category : 'Lainnya',
      minutes: Math.max(1, Math.round(Number(item.minutes)) || 1),
      ingredients: typeof item.ingredients === 'string' ? item.ingredients : '',
      instructions: typeof item.instructions === 'string' ? item.instructions : '',
      favorite: Boolean(item.favorite),
      ...(isPhotoUrl(item.imageUrl) ? { imageUrl: item.imageUrl } : {}),
    }));
  return clean.length === input.length ? clean : clean.length ? clean : null;
}
