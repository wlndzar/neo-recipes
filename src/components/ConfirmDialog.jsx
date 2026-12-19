import { useEffect, useRef } from 'react';

export default function ConfirmDialog({ open, title, description, confirmLabel = 'Ya, hapus', onConfirm, onCancel }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={ref} className="nb-dialog" aria-labelledby="confirm-title" onCancel={(e) => { e.preventDefault(); onCancel(); }}>
      <div className="bg-red" style={{ padding: '.9rem 1.25rem', borderBottom: '3px solid var(--line)' }}>
        <h2 id="confirm-title" style={{ fontSize: '1.3rem' }}>{title}</h2>
      </div>
      <div style={{ padding: '1.25rem', display: 'grid', gap: '1.25rem' }}>
        <p>{description}</p>
        <div style={{ display: 'flex', gap: '.75rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
          <button type="button" className="btn" onClick={onCancel}>Batal</button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>{confirmLabel}</button>
        </div>
      </div>
    </dialog>
  );
}
