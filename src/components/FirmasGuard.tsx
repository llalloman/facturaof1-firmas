import type { ReactNode } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { isPlatformIdentity, useAuthStore } from '../store/authStore';

export default function FirmasGuard({ children }: { children: ReactNode }) {
  const location = useLocation();
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  if (user?.debe_cambiar_password) return <Navigate to="/cambiar-password" replace />;
  if (user?.rol !== 'SUPER_ADMIN' && !user?.email_verificado) {
    return <Navigate to="/verificar-email" replace />;
  }

  const hasSignatureAccess = Boolean(
    user?.rol === 'SUPER_ADMIN' || (isPlatformIdentity(user) && user?.accesos_plataforma?.some((access) =>
      access.rol === 'ADMIN_GLOBAL' || access.alcances?.includes('firmas'),
    )),
  );
  if (!hasSignatureAccess) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <section className="max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-black text-slate-900">Acceso restringido</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">Tu usuario no tiene el permiso de plataforma para administrar solicitudes de firma.</p>
          <Link to="/solicitar-firma-electronica" className="mt-6 inline-flex rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-bold text-white">Ir a solicitudes públicas</Link>
        </section>
      </main>
    );
  }
  return <>{children}</>;
}
