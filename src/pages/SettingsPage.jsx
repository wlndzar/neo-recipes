import { Download, RotateCcw, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import { useToast } from '../components/Toast.jsx';
import { initialRecipes } from '../data/recipes.js';
import { normalizeRecipes } from '../lib/utils.js';

const stack = ['React 19', 'Vite', 'Tailwind CSS 4', 'React Router', 'Lucide', 'localStorage', 'DummyJSON API'];

export default function SettingsPage({ recipes, onReplace }) {
  const fileRef = useRef(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const toast = useToast();

  function exportData() {
    const blob = new Blob([JSON.stringify(recipes, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = Object.assign(document.createElement('a'), { href: url, download: 'dapur-neo-resep.json' });
    link.click();
    URL.revokeObjectURL(url);
    toast(`${recipes.length} resep diekspor`);
  }

  async function importData(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const data = normalizeRecipes(JSON.parse(await file.text()));
      if (!data) throw new Error('kosong');
      onReplace(data);
      toast(`${data.length} resep diimpor`);
    } catch {
      toast('File tidak valid. Pilih file JSON hasil ekspor Dapur Neo.', { tone: 'error' });
    }
  }

  return (
    <div className="page">
      <div>
        <h1 className="page-title">Setelan</h1>
        <p className="muted" style={{ marginTop: '.5rem' }}>Data tersimpan di browser ini saja.</p>
      </div>

      <section className="nb-card pad" aria-labelledby="data" style={{ display: 'grid', gap: '1rem' }}>
        <h2 id="data" className="section-title" style={{ width: 'fit-content' }}>Data koleksi</h2>
        <p>Cadangkan koleksimu ke file JSON atau pulihkan dari cadangan sebelumnya.</p>
        <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-green" onClick={exportData}><Download size={18} aria-hidden="true" /> Ekspor JSON</button>
          <button type="button" className="btn btn-primary" onClick={() => fileRef.current?.click()}><Upload size={18} aria-hidden="true" /> Impor JSON</button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only" tabIndex={-1} aria-label="Pilih file JSON" onChange={importData} />
          <button type="button" className="btn btn-danger" onClick={() => setConfirmReset(true)}><RotateCcw size={18} aria-hidden="true" /> Reset ke contoh</button>
        </div>
      </section>

      <section className="nb-card pad bg-violet" aria-labelledby="tentang" style={{ display: 'grid', gap: '1rem' }}>
        <h2 id="tentang" style={{ fontSize: '1.6rem' }}>Tentang Dapur Neo</h2>
        <p style={{ maxWidth: '65ch' }}>
          Dapur Neo adalah buku resep pribadi untuk mencatat bahan dan langkah, menandai favorit, lalu memasak
          step-by-step dengan timer. Versi neobrutalism ini adalah redesign dari proyek contoh “Buku Resep”
          dari React Journey (Coders Club) dengan alur ala aplikasi sungguhan.
        </p>
        <ul className="tag-list" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {stack.map((item) => <li key={item} className="badge">{item}</li>)}
        </ul>
      </section>

      <ConfirmDialog
        open={confirmReset}
        title="Reset ke data contoh?"
        description="Seluruh resepmu akan diganti dengan enam resep contoh. Tindakan ini tidak bisa diurungkan, jadi ekspor dulu jika perlu."
        confirmLabel="Ya, reset"
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => { onReplace(initialRecipes); setConfirmReset(false); toast('Koleksi dikembalikan ke contoh', { tone: 'info' }); }}
      />
    </div>
  );
}
