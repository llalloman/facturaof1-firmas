import { FileSignature, LogOut, Ticket, BadgeDollarSign, Sparkles } from 'lucide-react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const links = [
  { path: '/firmas-electronicas', label: 'Solicitudes', icon: FileSignature, exact: true },
  { path: '/firmas-electronicas/precios', label: 'Precios', icon: BadgeDollarSign },
  { path: '/firmas-electronicas/promociones', label: 'Promociones', icon: Sparkles },
  { path: '/firmas-electronicas/cupones', label: 'Cupones', icon: Ticket },
];

export default function FirmaLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const signOut = () => { logout(); navigate('/login', { replace: true }); };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/firmas-electronicas" className="flex items-center gap-3">
            <img src="/logo-of1-1.png" alt="OF1 Solutions" className="h-10 w-auto" />
            <span className="border-l border-slate-200 pl-3 text-sm font-black">Solicitudes de Firma</span>
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-slate-600 sm:inline">{user?.email}</span>
            <button onClick={signOut} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 font-bold hover:bg-slate-50">
              <LogOut size={16} /> Salir
            </button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-screen-2xl gap-1 overflow-x-auto px-4 pb-3 sm:px-6">
          {links.map(({ path, label, icon: Icon, exact }) => {
            const active = exact ? location.pathname === path : location.pathname === path;
            return (
              <Link key={path} to={path} aria-current={active ? 'page' : undefined} className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold ${active ? 'bg-blue-700 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
                <Icon size={16} /> {label}
              </Link>
            );
          })}
        </nav>
      </header>
      <main className="mx-auto max-w-screen-2xl p-4 sm:p-6"><Outlet /></main>
    </div>
  );
}
