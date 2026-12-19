import { ChevronLeft, ChevronRight, PartyPopper, Pause, Play, RotateCcw, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { lines } from '../lib/utils.js';

const clock = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

export default function CookingMode({ recipe, onClose }) {
  const steps = lines(recipe.instructions);
  const [index, setIndex] = useState(0);
  const total = recipe.minutes * 60;
  const [left, setLeft] = useState(total);
  const [running, setRunning] = useState(false);
  const done = index >= steps.length;

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setLeft((value) => (value > 0 ? value - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, [running]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') setIndex((i) => Math.min(i + 1, steps.length));
      if (event.key === 'ArrowLeft') setIndex((i) => Math.max(i - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose, steps.length]);

  return (
    <div className="cook" role="dialog" aria-modal="true" aria-label={`Mode masak: ${recipe.name}`}>
      <div className="cook-head">
        <strong style={{ fontSize: '1.1rem' }}>{recipe.name}</strong>
        <button type="button" className="btn btn-sm" onClick={onClose}><X size={16} aria-hidden="true" /> Tutup</button>
      </div>
      <div className="progress" style={{ borderRadius: 0, borderInline: 0, borderTop: 0 }} aria-hidden="true">
        <span style={{ width: `${Math.min(100, (index / Math.max(steps.length, 1)) * 100)}%` }} />
      </div>
      <div className="cook-body">
        {done ? (
          <>
            <span className="empty-icon bg-green"><PartyPopper size={38} aria-hidden="true" /></span>
            <h2 style={{ fontSize: 'clamp(2rem, 7vw, 3.5rem)' }}>Selamat makan!</h2>
            <p className="muted">Semua langkah untuk {recipe.name} sudah selesai.</p>
          </>
        ) : (
          <>
            <span className="badge bg-blue">Langkah {index + 1} dari {steps.length}</span>
            <p className="nb-card cook-step" aria-live="polite">{steps[index]}</p>
          </>
        )}
        <div className="nb-card bg-violet" style={{ padding: '.6rem 1rem', display: 'flex', alignItems: 'center', gap: '.75rem' }}>
          <span className="timer" aria-label="Sisa waktu">{clock(left)}</span>
          <button type="button" className="btn btn-sm btn-icon" onClick={() => setRunning((v) => !v)} aria-label={running ? 'Jeda timer' : 'Mulai timer'}>
            {running ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
          <button type="button" className="btn btn-sm btn-icon" onClick={() => { setRunning(false); setLeft(total); }} aria-label="Atur ulang timer">
            <RotateCcw size={16} aria-hidden="true" />
          </button>
          {left === 0 && <strong role="alert">Waktu habis!</strong>}
        </div>
      </div>
      <div className="cook-foot">
        <button type="button" className="btn" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}>
          <ChevronLeft size={18} aria-hidden="true" /> Sebelumnya
        </button>
        {done ? (
          <button type="button" className="btn btn-green" onClick={onClose}>Selesai</button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={() => setIndex((i) => i + 1)}>
            {index === steps.length - 1 ? 'Selesai' : 'Berikutnya'} <ChevronRight size={18} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
