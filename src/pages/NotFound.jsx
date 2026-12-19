import { Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';

export default function NotFound() {
  return (
    <div className="page">
      <EmptyState icon={Compass} title="404 — Halaman tidak ditemukan" description="Sepertinya kamu tersesat di dapur yang salah.">
        <Link to="/" className="btn btn-primary">Kembali ke beranda</Link>
      </EmptyState>
    </div>
  );
}
